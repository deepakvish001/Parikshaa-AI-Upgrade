Ek visa agent har shaam Kiran Colour Lab ko 240 passport photos bhejta hai. Kal unme se teen par paper atak gaya. Poora job ruk gaya, aur button ek hi tha, "sab dobara chhaapo": 237 achhe prints koode me gaye. **`server.js` me `run(job)` badlo aur `POST /jobs/:id/retry` likho**, taaki ek kharab print kisi ko na roke aur sirf wahi dobara chhape jo fail hua.

`machine.js` ka `print(photo)` ek promise deta hai. Wo aise error se fail hota hai jisme `message` aur `passing` hain:

- `passing` `true` hai (paper jam): agli baar ho sakta hai.
- `passing` `false` hai (kharab file): kabhi nahi hoga.

Photos ek ke baad ek chhapti hain, bheje hue kram me. Sabki koshish ho jaane par job `done` hai agar har photo nikli, warna `partly`. **`GET /jobs/:id`**:

```json
{"id": 1, "state": "partly", "printed": 238, "total": 240, "failed": [{"photo": "P7.jpg", "error": "Paper jam", "tries": 1}, {"photo": "P90.jpg", "error": "File is damaged", "tries": 1}]}
```

`failed` me wo photos hain jinki aakhri koshish fail hui, bheje hue kram me. Photo nikal aaye to wo isse hat jaati hai, aur koshish tab gini jaati hai jab wo khatam ho.

**`POST /jobs/:id/retry`** usi job me `failed` ki wo photos dobara chhaapta hai jinki dikkat passing thi aur jinki kul 3 se kam koshishein hui hain.

| | Status | Jawab |
|---|---|---|
| aisi photos hain | `202` | job, phir se `working` |
| job abhi chal raha hai | `409` | `{"error": "Still printing"}` |
| aisi koi nahi | `409` | `{"error": "Nothing to print again"}` |
| anjaan job | `404` | `{"error": "No such job"}` |

Aazmaane ke liye `POST /machine/print` ko `{"count": 3, "jam": ["P2.jpg"], "damaged": ["P3.jpg"]}` do, to teen prints khatam hote hain, aur wo do fail. Server `process.env.PORT` par sunta hai.
