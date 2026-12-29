**Change `server.js`** so that print jobs outlive a restart and **every print comes out exactly once**.

After a power cut at Kiran Colour Lab the server came back and remembered nothing. The orders of a school were lost. One was sent again by hand, and its prints came out twice.

`POST /jobs` with `{"photos": ["R1.jpg", "R2.jpg"]}` and `GET /jobs/:id` answer as before (`404` for an unknown job):

```json
{"id": 1, "state": "working", "printed": 1, "total": 2}
```

There is one machine: one job after another, oldest first, photo by photo. After a restart:

1. Finished jobs are still there, with their numbers.
2. A job that was `working` goes on where it was. Then the `waiting` ones follow. This starts by itself, without a new order.
3. New jobs get new ids.
4. `printed` counts what has really come out.

You have:

- `store.js`: `save(jobs)` writes a list to the disk at once; `load()` gives it back (`[]` at the very first start).
- `machine.js`: `print(ref, photo)` gives a promise that is kept when the print is out. `ref` is **your own** name for this one print, a text. The same `ref` sent twice is printed twice.
- `cameOut(ref)` says whether a print with that name has come out. It reads the machine's own log, which outlives a power cut.

The power can go after a print has come out and before our server hears of it. An order may hold the same photo twice: those are two prints.

To try it out, `POST /machine/print` with `{"count": 2}` lets two prints come out; with `"cut": true` our server never hears of the last one. `GET /machine/log` shows all prints. The server listens on `process.env.PORT`.
