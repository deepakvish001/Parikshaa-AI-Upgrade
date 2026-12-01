Coding club me Meera ma'am har Friday board par ek chhota program likhti hain aur poochhti hain, "Ye kya print karega?" Programs me sirf boxes aur arrows hote hain. Class ke jawab jaldi jaanchne ke liye, tum ek program likhoge jo unki scripts chalata hai.

Yahan **boxes** aur **variables** hain. Ek box me ek number hota hai. Variable ek naam hai jiske paas ek arrow hai: wo ek box ki taraf point karta hai, ya kisi ki taraf nahi (`null`). Har variable `null` se shuru hota hai. Kai variables ek hi box ki taraf point kar sakte hain.

Script ki har line in chhe roopon me se ek hai (`x` aur `y` variable names hain, `v` ek number hai):

| Line | Kya karti hai |
|---|---|
| `x = new v` | `v` wala ek **naya** box banati hai. Ab `x` uski taraf point karta hai. |
| `x = y` | `x` ab us box ki taraf point karta hai jiski taraf `y` karta hai (ya `null` ki taraf agar `y` `null` hai). Koi box copy nahi hota. |
| `x = null` | `x` ab kisi ki taraf point nahi karta. |
| `x.val = v` | Jis box ki taraf `x` point karta hai usme `v` daalti hai. Us box ki taraf point karne wala har variable badlav dekhta hai. |
| `print x` | Jis box ki taraf `x` point karta hai uska number print karti hai, ya `null` agar `x` kisi ki taraf point nahi karta. |
| `same x y` | Agar `x` aur `y` **ek hi box** ki taraf point karte hain to `YES` print karti hai, warna `NO`. Do `null` variables ek jaise gine jaate hain. |

Java references bilkul aise hi kaam karte hain, aur C++ ke objects wale pointers bhi.

**Script ka output print karo, har `print` aur `same` line ke liye ek line.**

Function `runScript(lines)` likho (Python me: `run_script`). Ye lines ko kram se chalata hai aur print hui lines lautata hai. C me `run_line(line)` likho, jo ek line chalata hai aur uska output print karta hai.

Kuch baatein dhyan me rakho:

- `same` boxes ke baare me poochhta hai, numbers ke baare me nahi. Do alag boxes jinme dono me 7 hai, `NO` dete hain.
- `x = new v` us box ko kabhi nahi badalta jiski taraf `x` pehle point karta tha. Wo box baaki har variable ke liye waisa hi rehta hai.
- Line `x.val = v` sirf tab aati hai jab `x` kisi box ki taraf point karta hai.
- Script me kam se kam ek `print` ya `same` line hai.
