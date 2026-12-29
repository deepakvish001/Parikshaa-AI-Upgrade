`n` tractor number `1` se `n` hain. Tractor `i` se `h` ghante ke kaam ka kharch `fee[i] + rate[i] * h` rupaye hai.

`q` kisanon me se har ek ka `h` ghante ka kaam hai aur un tractors ki list hai jinhe wo **nahi** bulayega. List khaali bhi ho sakti hai, usme koi number do baar nahi, aur wo **kisi khaas kram me nahi** hai. Kisanon ka ek doosre par asar nahi.

**Har kisan ke liye batao ki list se bahar wale tractors me sabse kam kharch kya hai.** Agar saare tractor list me hain, to jawab `-1` hai.

Function `cheapestAllowed(n, q, fee, rate, h, banned)` likho (Python me: `cheapest_allowed`), jisme `banned[j]` kisan `j` ki list hai, aur `q` jawab lautao. C me saari lists ek array me aati hain: kisan `j` ke hisse me `banned[start[j]]` se `banned[start[j+1]-1]` hain.
