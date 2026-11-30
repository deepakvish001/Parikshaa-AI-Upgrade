**Dry run** ka matlab hai program ko haath se chalana, ek-ek line, aur har line ke baad likhna ki har variable me kya hai. Ye debugging ki sabse kaam ki skill hai jo aap seekhoge, aur isme sirf kaagaz chahiye.

Neeche ka slider Udaharan 2 ka input `6 4` ke saath dry run karta hai. Frames me aage badho aur har frame par zor se bolo ki aap kis hisse me ho: input, process ya output.

| Is line ke baad | length | width | half | perimeter | chhapa |
|---|---|---|---|---|---|
| input padha | 6 | 4 | – | – | – |
| `half = length + width` | 6 | 4 | 10 | – | – |
| `perimeter = 2 * half` | 6 | 4 | 10 | 20 | – |
| print | 6 | 4 | 10 | 20 | `20` |

Aisi table ko **trace table** kehte hain. S1 me aap loops ki trace tables bharoge, jahan values kai baar badalti hain.
