Photographers apne phone ke app se Kiran Colour Lab ko yearbooks ke order bhejte hain. Network toot jaaye to app ko hamara jawab kabhi nahi milta, isliye wo order dobara bhejta hai. Pichhle hafte Amravati ke ek school ko unhi 300 yearbooks ke do crate mile, aur photographer ko do bill. **`server.js` me `POST /yearbooks` poora karo**, taaki ek order ek hi job rahe, chahe wo kitni baar aaye.

```json
{"studio": "Tarang", "orderNo": "112", "copies": 300, "pages": 48}
```

`orderNo` photographer ka apna number hai. Do studios ke paas order 112 ho sakta hai. Ye fields hamesha hote hain.

| Order | Jawab |
|---|---|
| naya hai | `202`, `Location: /jobs/1`, `{"id": 1, "state": "working"}` |
| pehle aa chuka, copies aur pages wahi | `200`, wahi `Location`, job jaisa abhi hai. Kuch nahi chhapta |
| pehle aa chuka, par copies ya pages alag | `409` aur `{"error": "Order 112 came before with other details", "job": "/jobs/1"}`. Kuch nahi chhapta |
| pehle aa chuka, aur uska aakhri job `failed` hai | naya job, jawab naye order jaisa, copies aur pages chahe jo hon |

- Wahi order **ek hi pal me** do baar aa sakta hai: ek job, ek `202`.
- Fail hue job ke baad naya bana, to ab naya hi maana jaata hai.
- Jawab kabhi chhapne ka intezaar nahi karta.

`GET /jobs/:id` taiyaar hai. `jobs.js` lab ki book hai, aur dheemi: `allJobs()` saare jobs ka promise deta hai, purane pehle, `addJob(order)` naye job ka; dono 30 ms lete hain. `startPrinting(job)` use machine par rakhta hai aur khatam hone par uska `state` badalta hai.

Aazmaane ke liye `POST /machine/end` ko `{"id": 1, "state": "done"}` (ya `"failed"`) do, to print khatam hota hai. Server `process.env.PORT` par sunta hai.
