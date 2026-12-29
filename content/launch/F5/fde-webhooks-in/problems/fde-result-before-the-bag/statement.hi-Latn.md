Donor camps apne bags shaam ko hamare register me likhte hain. Testing lab zyada tez hai: wo bag ke results dopahar me hi bhej deta hai. Hum `404 No such bag` kehte the; teen koshish ke baad lab ne haar maan li, aur 31 bags bina blood group ke fridge me pade hain.

**`server.js` poora karo** taaki koi result na khoye. `store.js` register hai, doosri machine par: har call me thoda time lagta hai.

**`POST /lab/results`** `{"id": "r-501", "bag": "KD-204", "test": "group", "value": "O+"}`

| | Status | Jawab |
|---|---|---|
| Bag register me hai: result jodo | `200` | `{"waiting": false}` |
| Abhi nahi hai: aane tak result rakho | `202` | `{"waiting": true}` |

Lab ek result dobara bhej sakta hai. Ek `id` ek hi baar liya jaata hai, chahe result ruka ho ya nahi; jawab wo hai jo bag ki abhi ki haalat se mele.

**`POST /bags`** `{"bag": "KD-204", "camp": "karad"}`, camp se: `201` aur bag, un results ke saath jo uske liye ruke the, aane ke kram me.

```json
{"bag": "KD-204", "camp": "karad", "results": [{"test": "group", "value": "O+"}]}
```

Jo bag pehle se hai: `200` aur bag jaisa hai waisa; kuch nahi badalta.

**`GET /waiting`**, support ke liye: `[{"bag": "KD-204", "results": 1}]`, wo bags jinke results ruke hain, sabse zyada der se ruka hua pehle. Register me aate hi bag list se hat jaata hai.

- Result aur uska bag **ek hi pal me** aa sakte hain, kisi bhi kram me. Result ko bag tak pahunchna hi hai.

`GET /bags/:bag` taiyaar hai. Hamari apni list ke liye memory kaafi hai. Server `process.env.PORT` par sunta hai.
