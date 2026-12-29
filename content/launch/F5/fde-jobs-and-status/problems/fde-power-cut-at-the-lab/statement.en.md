There was a power cut at Kiran Colour Lab in the night. The server came back by itself, but it remembered nothing: 3 orders for a school's sports day were lost, and their addresses answered `404`. The technician sent one of them again by hand, and 140 prints came out twice. **Change `server.js`** so that jobs outlive a restart and **every print comes out exactly once**.

`POST /jobs` with `{"photos": ["R1.jpg", "R2.jpg"]}` and `GET /jobs/:id` answer as before (`404` for an unknown job):

```json
{"id": 1, "state": "working", "printed": 1, "total": 2}
```

There is one machine: one job after another, oldest first, photo by photo. After a restart:

- Finished jobs are still there, with their numbers.
- A job that was `working` goes on where it was, then the `waiting` ones follow, by themselves. Nobody has to send a new order first.
- New jobs get new ids.
- `printed` counts what has really come out.

You have:

- `store.js`: `save(jobs)` writes a list to the disk at once, `load()` gives it back (`[]` at the very first start).
- `machine.js`: `print(ref, photo)` gives a promise that is kept when the print is out. `ref` is **your own** name for this one print, a text. The machine writes it into its own log, which outlives a power cut; `cameOut(ref)` says whether a print with that name has come out. The same `ref` sent twice is printed twice.

The power can go after a print has come out and before our server hears of it. An order may hold the same photo twice: those are two prints.

To try it out, `POST /machine/print` with `{"count": 2}` lets two prints come out; with `"cut": true` our server never hears of the last one. `GET /machine/log` shows all prints. The server listens on `process.env.PORT`.
