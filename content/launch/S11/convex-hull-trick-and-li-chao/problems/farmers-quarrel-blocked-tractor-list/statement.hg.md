`n` tractor kiraye par hain, number `1` se `n`. Tractor `i` se `h` ghante ke kaam ka kharch `fee[i] + rate[i] * h` rupaye hai.

Ek ke baad ek `q` kisan aate hain. Har kisan ka `h` ghante ka kaam hai aur un tractors ki list hai jinhe wo **nahi** bulayega, kyunki unke maalikon se jhagda hua hai. List khaali bhi ho sakti hai. Usme koi number do baar nahi, par wo **kisi khaas kram me nahi** hai. Kisanon ka ek doosre par asar nahi: tractor kabhi khatam nahi hota.

**Har kisan ke liye batao ki list se bahar wale tractors me sabse kam kharch kya hai.** Agar saare tractor list me hain, to jawab `-1` hai.

Function `cheapestAllowed(n, q, fee, rate, h, banned)` likho (Python me: `cheapest_allowed`), jisme `banned[j]` kisan `j` ki list hai, aur `q` jawab lautao. C me saari lists ek array me aati hain: kisan `j` ke hisse me `banned[start[j]]` se `banned[start[j+1]-1]` hain.
