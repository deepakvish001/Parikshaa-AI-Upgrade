Do teams ne ek hi traffic camera ke liye apna apna detector banaya. Tulna ke liye ek number chahiye jo har gaadi dhoondhne, use theek jagah dhoondhne, aur galat boxes se zyada sahi boxes par bharosa karne ka inaam de.

Logon ne asli gaadiyan mark ki hain. `truths` ka shape `(T, 7)` hai, rows `photo, class, hard, x1, y1, x2, y2`; `hard` 1 us gaadi ke liye hai jo itni chhupi hai ki uski wajah se na kisi ka nuksaan ho na faayda, warna 0. `found` ka shape `(D, 6)` hai, rows `photo, class, x1, y1, x2, y2`, aur `scores` ka shape `(D,)` hai. IoU do boxes ka common area hai, dono ke milkar ghere hue area se divide karke.

**Marking**, ek class aur ek IoU line ke liye. Us class ke mile hue boxes saari photos se ek saath lo, sabse bade score se neeche ki taraf (tie: chhota index). Har ek ke liye sirf usi photo ki, usi class ki wo asli gaadiyan dekho jinka IoU **kam se kam** line ho:

- Unmein se kuch hard nahi hain aur abhi li nahi gayi, to sabse bade IoU wali lo (tie: chhota index). Box **sahi** hai.
- Warna, unmein se kuch hard hain, to box **skip** hota hai: wo kahin nahi ginta. Hard gaadi kabhi kharch nahi hoti.
- Warna box **galat** hai.

**Curve.** $G$ us class ki un gaadiyon ki ginti hai jo hard nahi hain. Har box ke baad jo skip nahi hua, precision ab tak ka sahi / (sahi + galat) hai, aur recall sahi / $G$. $q(r)$ curve ke un steps ki sabse badi precision hai jinka recall **kam se kam** $r$ hai, aur aisa koi step na ho to 0.

**Average precision (AP):**

- `mode` `"area"`: $r$ 0 se 1 tak $q$ ke neeche ka area.
- `mode` `"grid"`: 101 values $r = 0, \frac{1}{100}, \frac{2}{100}, \dots, 1$ par $q(r)$ ka mean. Jo recall theek $r$ ke barabar ho wo ginta hai, isliye whole numbers mein compare karo: $100 \cdot \text{sahi} \ge j \cdot G$.

**`camera_map(truths, found, scores, classes, lines, mode)` likho.** `table` aur `mean` return karo. `table` ka shape `(classes, L)` hai: `lines` ki `L` values mein se har ek par har class ka AP, aur jis class ka $G$ 0 hai uski poori row mein `-1`. `mean` baaki rows ki saari entries ka mean hai, aur aisi koi row na ho to 0. Inputs ko mat badalna.
