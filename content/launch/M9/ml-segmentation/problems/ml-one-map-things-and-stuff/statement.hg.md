Ek drone parking lot ki film banata hai. Ek model akeli gaadiyan dhoondta hai aur har ek ka ek mask deta hai; ye masks ek doosre par chadh sakte hain. Doosra model har pixel ko ek class deta hai, par do cars ko alag nahi karta. Team ko **ek map** chahiye jisme har pixel zyada se zyada ek tukde ka ho, aur phir uska score.

Classes `0` se `K - 1` hain. `T` se chhoti classes **things** hain (car, bus): har gaadi apna alag tukda hai. Baaki **stuff** hain (sadak, ghaas): ek class ke saare pixels milkar ek tukda hain.

**Part 1. `merge_map(masks, scores, classes, stuff, T, keep, area_min)` likho.** Khaali map se shuru karo; 0 ka matlab pixel khaali hai. Tukdon ko `1, 2, 3, ...` number usi kram mein milte hain jisme wo paint hote hain.

1. `N` gaadi masks ko sabse bade score se sabse chhote tak lo; score barabar ho to chhote index wala pehle. Mask ke wo pixels gino jo abhi khaali hain. Agar ek bhi nahi, ya wo mask ke saare pixels ke `keep` percent se **kam** hain, to is mask ko poora chhod do. Warna uske khaali pixels ko agla tukda bana kar paint karo. Paint hue pixels phir kabhi nahi badalte.
2. Phir stuff classes `T, T + 1, ..., K - 1` isi kram mein lo. Wo pixels gino jo abhi khaali hain aur jinki `stuff` mein yahi class hai. Agar wo **kam se kam** `area_min` hain, to unhe agla tukda bana kar paint karo. Jahan `stuff` kisi thing class ka naam leta hai, wahan use mat maano aur pixel khaali rehta hai. (`K` yahan nahi milta: jo class `stuff` mein kabhi nahi aati, uske paas paint karne ko pixels hi nahi.)

`masks` ka shape `(N, H, W)` hai, 0 aur 1 ke saath, `scores` aur `classes` ki length `N` hai, aur `stuff` ka shape `(H, W)` hai. Map return karo, shape `(H, W)`, aur tukde 1, 2, 3 vagairah ki classes ki list.

**Part 2. `map_quality(pieces, piece_class, truth, truth_class, K)` likho.** `pieces` aur `piece_class` wahi hain jo part 1 ne return kiya. `truth` usi tarah ka map hai jisme tukde `1` se `S` hain, aur `truth_class` mein unki `S` classes hain. `truth` mein 0 ka matlab **void** hai: kisi ko nahi pata wahan kya hai.

Paint kiye tukde $p$ aur asli tukde $g$ ke liye, $p'$ matlab $p$ ke wo pixels jo `truth` mein void nahi hain.

$$\text{IoU}(p, g) = \frac{|p' \cap g|}{|p' \cup g|}$$

Dono **match** karte hain agar class ek hi ho aur IoU 0.5 se **zyada** ho. (Kisi tukde ke do match nahi ho sakte.) Har class ke liye gino:

- `TP`: matches;
- `FP`: bina match wale paint kiye tukde, par jis tukde ke **aadhe se zyada** pixels void par hain wo nahi gina jaata;
- `FN`: bina match wale asli tukde.

$$\text{PQ}_{class} = \frac{\text{sum of the IoU of its matches}}{TP + FP / 2 + FN / 2}$$

Jis class ke `TP`, `FP` aur `FN` teeno 0 hain, use `-1` milta hai aur wo mean mein nahi aati. Do cheezein return karo: `K` values $\text{PQ}_{class}$ ka array, aur hissa lene wali classes par unka mean.

Inputs ko mat badalna.
