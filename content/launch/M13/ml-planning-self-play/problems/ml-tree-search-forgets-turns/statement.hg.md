Arjun (player `0`) aur Divya (player `1`) Kabza khelte hain, ek chhota board game. Jo token pakadta hai wo **phir se** chalta hai, isliye har chaal ke baad baari nahi badalti. Unka program ek tree ke andar game ko kai baar khelkar aur ginkar sochta hai.

Tree ki jagah `0` abhi ki position hai; jagah `i` apne se pehle wali jagah `parent[i]` ke neeche hai. `who[i]` wo player hai jo jagah `i` par chalta hai. `result[i]` batata hai ki jagah `i` se ek jaldi wala playout kaise khatam hota hai: `1` jab Arjun jeete, `0` draw par, `-1` jab Divya jeete. Jis jagah ke neeche kuch nahi, wo khatam game hai, aur `result[i]` uska asli ant hai.

Program ka ek play aise chalta hai:

1. **Chalo.** Jagah `0` se shuru karo. Jab tak abhi wali jagah ke theek neeche ki har jagah dekhi ja chuki hai, us par jao jiski value sabse achhi hai

$$U(j) = \text{mean}(j) + c \cdot \sqrt{\frac{\ln N(i)}{N(j)}}$$

Yahan $i$ abhi wali jagah hai, $j$ uske theek neeche ki jagah, $N$ ginta hai ki pehle ke kitne plays ek jagah se guzre, aur $\text{mean}(j)$ un plays ka average result hai jo $j$ se guzre. Doosra hissa, $c$ wala, program ki curiosity hai: kam dekhi gayi jagahon ke liye wo bada hota hai. `1e-9` ke andar ki values barabar hain; sabse chhota number jeetta hai.

2. **Kholo.** Agar abhi wali jagah ke neeche kuch jagahein ab tak nahi dekhi gayi, to unmein sabse chhote number wali par jao aur wahin ruko. Agar neeche kuch nahi hai, tab bhi ruko.
3. **Playout.** Jahan chalna ruka, wahan ka `result` padho.
4. **Wapas jao.** Raaste ki har jagah, jagah `0` bhi, ek play aur ginti hai aur result jodti hai.

`plays` plays ke baad program `0` ke neeche ki sabse zyada dekhi gayi jagah batata hai; tie mein sabse chhota number jeetta hai.

**Starter ka program toota hua hai.** Ek test mein ek chaal turant jeet jaati hai agar Divya galti kare, aur haar jaati hai agar wo achha jawab de. Program wahi chaal batata hai, aur jitne zyada plays milte hain, utna pakka hota jaata hai. Jab jagah `0` par Divya ko chalna ho, to salah aur bhi buri hai: use wo chaalein pasand aati hain jinse Divya haarti hai. Har player ke liye maanna chahiye ki wo wahi chunta hai jo **uske apne liye** achha hai.

**`think(parent, who, result, plays, c)` theek karo.** Teen cheezein return karo: `0` ke theek neeche ki jagahon ke visits unke number ke kram mein, batayi gayi jagah, aur saare plays ka average result us player ki nazar se jo jagah `0` par chalta hai (us player ki jeet `1` hai).
