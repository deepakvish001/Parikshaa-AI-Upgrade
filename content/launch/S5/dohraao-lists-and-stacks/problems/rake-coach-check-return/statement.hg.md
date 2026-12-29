Train se coaches nikaalo, aakhri nikla pehle wapas lagao, aur coach ke padosi batao.

Coaches engine ki taraf se `1, 2, …, n` hain. Pit line ek **dead-end** track hai: sirf **sabse baad** me gaya coach bahar aa sakta hai. `q` commands hain:

- `D x`: rake wala coach `x` pit line me jaata hai; rake jud jaati hai.
- `R`: pit line ke khule sire wala coach **apni purani jagah** lautta hai, aage aur peeche wale coaches ke beech. Pit line khaali ho to kuch nahi.
- `Q x`: rake ke coach `x` ke **theek aage aur theek peeche wale coach print karo**, koi na ho to `0`.

Jaise `n = 5`: `D 2` aur `D 4` ke baad rake `1 3 5` hai, to `Q 3` `1 5` print karta hai. Phir `R` 4 ko laata hai: `1 3 4 5`, aur `Q 5` `4 0` deta hai.

`detachCoach(x)`, `putBack()` aur `neighbours(x)` likho (Python aur C me: `detach_coach`, `put_back`, `neighbours`). 200000 coaches aur 60000 commands hain, to har function `O(1)` banao.
