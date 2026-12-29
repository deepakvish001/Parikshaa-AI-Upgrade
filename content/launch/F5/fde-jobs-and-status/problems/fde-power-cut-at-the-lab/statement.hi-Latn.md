Kiran Colour Lab me raat ko bijli gayi. Server khud wapas aa gaya, par use kuch yaad nahi tha: ek school ke sports day ke 3 orders kho gaye, aur unke address `404` dene lage. Technician ne unme se ek haath se dobara bheja, aur 140 prints do baar nikle. **`server.js` badlo**, taaki jobs restart ke baad bhi rahein aur **har print theek ek baar nikle**.

`POST /jobs` `{"photos": ["R1.jpg", "R2.jpg"]}` ke saath aur `GET /jobs/:id` pehle jaise jawab dete hain (anjaan job par `404`):

```json
{"id": 1, "state": "working", "printed": 1, "total": 2}
```

Machine ek hai: ek ke baad ek job, purana pehle, photo ke baad photo. Restart ke baad:

- Poore hue jobs abhi bhi hain, apne numbers ke saath.
- Jo job `working` tha wo wahin se aage chalta hai, phir `waiting` wale, apne aap. Iske liye kisi ko naya order nahi bhejna padta.
- Naye jobs ko nayi id milti hai.
- `printed` wahi ginta hai jo sach me nikla.

Aapke paas hai:

- `store.js`: `save(jobs)` ek list turant disk par likhta hai, `load()` use wapas deta hai (sabse pehle start par `[]`).
- `machine.js`: `print(ref, photo)` ek promise deta hai jo print nikalne par poora hota hai. `ref` is ek print ka **aapka apna** naam hai, ek text. Machine use apne log me likhti hai, jo bijli jaane par bhi rehta hai; `cameOut(ref)` batata hai ki is naam ka print nikla ya nahi. Wahi `ref` do baar bheja to do baar chhapta hai.

Bijli tab bhi jaa sakti hai jab print nikal chuka ho aur hamare server ko abhi pata na chala ho. Ek order me wahi photo do baar ho sakti hai: wo do prints hain.

Aazmaane ke liye `POST /machine/print` ko `{"count": 2}` do, to do prints nikalte hain; saath me `"cut": true` ho to aakhri print ka pata hamare server ko kabhi nahi chalta. `GET /machine/log` saare prints dikhata hai. Server `process.env.PORT` par sunta hai.
