**`server.js` badlo** taaki print jobs restart ke baad bhi rahein aur **har print theek ek baar nikle**.

Kiran Colour Lab me bijli jaane ke baad server wapas aaya, par use kuch yaad nahi tha. Ek school ke orders kho gaye. Ek order haath se dobara bheja gaya, aur uske prints do baar nikle.

`POST /jobs` `{"photos": ["R1.jpg", "R2.jpg"]}` ke saath aur `GET /jobs/:id` pehle jaise jawab dete hain (anjaan job par `404`):

```json
{"id": 1, "state": "working", "printed": 1, "total": 2}
```

Machine ek hai: ek ke baad ek job, purana pehle, photo ke baad photo. Restart ke baad:

1. Poore hue jobs abhi bhi hain, apne numbers ke saath.
2. Jo job `working` tha wo wahin se aage chalta hai. Phir `waiting` wale aate hain. Ye apne aap shuru hota hai, bina naye order ke.
3. Naye jobs ko nayi id milti hai.
4. `printed` wahi ginta hai jo sach me nikla.

Tumhare paas hai:

- `store.js`: `save(jobs)` ek list turant disk par likhta hai; `load()` use wapas deta hai (sabse pehle start par `[]`).
- `machine.js`: `print(ref, photo)` ek promise deta hai jo print nikalne par poora hota hai. `ref` is ek print ka **tumhara apna** naam hai, ek text. Wahi `ref` do baar bheja to do baar chhapta hai.
- `cameOut(ref)` batata hai ki is naam ka print nikla ya nahi. Wo machine ka apna log padhta hai, jo bijli jaane par bhi rehta hai.

Bijli tab bhi jaa sakti hai jab print nikal chuka ho aur hamare server ko abhi pata na chala ho. Ek order me wahi photo do baar ho sakti hai: wo do prints hain.

Aazmaane ke liye `POST /machine/print` ko `{"count": 2}` do, to do prints nikalte hain; saath me `"cut": true` ho to aakhri print ka pata hamare server ko kabhi nahi chalta. `GET /machine/log` saare prints dikhata hai. Server `process.env.PORT` par sunta hai.
