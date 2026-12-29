Tay karo ki stands Monday ko purana program chhod sakte hain ya nahi, kaunse shuru honge, aur baaki kiska wait kar rahe hain. **`go_live(job)` likho.**

Ye 7 me se aakhri step hai. Meenal ye maalik ko dikhayegi, isliye har number sahi ho. Saare chhe steps starter me ready hain. `run_all` unhe customer ki files par chala chuka hai: `sync` ki do raatein, agent ki ek subah, aur golden set.

`job` me ye hai:

- `day`: shuru hone ka din, jaise `"2026-12-07"`;
- `master`: master list, `id` wale records;
- `match`: `match_stands` ka result, `pairs` (stand se `id` tak) aur `ask` (stand se `id` ki list tak) ke saath;
- `nights`: do dicts, pehli aur doosri raat ke liye, har ek me `writes` (ek number), `clash` (stand se uske fields tak) aur `failed` (stands ki list);
- `cards`: abhi ka board, stand se uske card tak, `permit`, `valid_till`, `cycles`, `allowed`, `open` ke saath;
- `log`: pilot aur aaj subah ki entries, kram se: `{"ask": [[stand, before, after], ...], "yes": ...}` ya `{"write": stand, "cycles": after}`;
- `score`: step 6 ka result.

`decision`, `stop`, `ready`, `wait` aur `soon` ke saath **dict return karo**.

**`stop`**: jo poori shuruaat rok deta hai. Inki list:

- `"sync"`: doosri raat ne ab bhi kuch likha. Wahi sheet dobara aaye to raat shaant honi chahiye.
- `"answers"`: `percent` 90 se kam hai, ya kisi kind me chaar me se teen se kam questions pass hue.
- `"approval"`: log ke kisi write ki apni haan nahi hai. Use **pehle** ka ek `ask` chahiye jisme haan ho, aur ek line jisme wahi stand aur baad ka wahi number ho. Ek line ek hi write ki ijaazat deti hai.

**`wait`**: master list ke har us record ke liye jo shuru nahi ho sakta, uski `id` se uski saari wajahon ki list tak:

1. Jis record ka stand `pairs` me nahi hai uski ek hi wajah hai: `"match"` agar uski `id` `ask` ki kisi list me ho, warna `"missing"` (sheet ki bad row wala stand bhi yahin aata hai).
2. Jis record ke stand ka card nahi hai uski ek hi wajah hai: `"board"`.
3. Baaki sab ke liye, jo jo sach ho:
   - `"board"`: stand **doosri** raat ke `clash` ya `failed` me hai;
   - `"closed"`: card `open` nahi hai;
   - `"permit"`: `valid_till` hai hi nahi, ya `day` se pehle ka hai;
   - `"cycles"`: `allowed` se zyada cycles.

**`ready`**: master list ke baaki saare records ki `id`.

**`soon`**: wo ready jinka permit `day` ke baad zyada se zyada 30 din me khatam hota hai, sabse pehle khatam hone wala pehle, phir chhoti `id`.

**`decision`**: `"no go"` jab `stop` khaali na ho ya 80 percent se kam records ready hon; warna sab ready hon to `"go"`, aur na hon to `"go with some"`.
