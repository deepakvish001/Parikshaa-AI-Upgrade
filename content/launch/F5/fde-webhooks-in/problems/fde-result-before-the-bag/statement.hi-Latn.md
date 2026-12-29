Lab ka har result uske blood bag me jodo, aur bag se pehle aaye results ko rakho. **`server.js` poora karo** taaki koi na khoye.

Camps bags shaam ko likhte hain, par testing lab results dopahar me bhejta hai. Humne unhe mana kiya, aur ab bags bina blood group ke fridge me hain.

`store.js` hamara register hai, doosri machine par: har call me thoda time lagta hai.

**`POST /lab/results`** `{"id": "r-501", "bag": "KD-204", "test": "group", "value": "O+"}`

| | Status | Jawab |
|---|---|---|
| Bag register me hai: result jodo | `200` | `{"waiting": false}` |
| Abhi nahi hai: aane tak result rakho | `202` | `{"waiting": true}` |

Lab result dohra sakta hai. Ek `id` ko ek hi baar lo, wo ruka ho ya nahi; jawab bag ki abhi ki haalat wala hai.

**`POST /bags`** `{"bag": "KD-204", "camp": "karad"}`: `201` aur bag, un results ke saath jo ruke the, aane ke kram me.

```json
{"bag": "KD-204", "camp": "karad", "results": [{"test": "group", "value": "O+"}]}
```

Jo bag pehle se hai: `200` aur bag, bina badle.

**`GET /waiting`**: `[{"bag": "KD-204", "results": 1}]`, sirf ruke results wale bags, sabse lamba intezaar pehle. Register me aate hi bag list se hat jaata hai.

Result aur uska bag **ek hi pal me** aa sakte hain, kisi bhi kram me. Result ko tab bhi bag tak pahunchna hai.

`GET /bags/:bag` taiyaar hai. Tumhari list ke liye memory kaafi hai. Server `process.env.PORT` par sunta hai.
