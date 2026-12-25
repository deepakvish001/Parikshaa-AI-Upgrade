Ek animal hospital hand scanner se paaltu jaanwar ka microchip padhta hai. Chip me word `p` hai. Ek swipe kam hi poora chip padhta hai. Baayein se swipe `p` ki koi **shuruaat** (beginning) record karta hai, aur daayein se swipe `p` ka koi **ant** (ending) record karta hai. Dono me letters apne normal kram me likhe jaate hain, kam se kam ek letter record hota hai, aur poora word bhi ho sakta hai.

Scanner saare swipes ko ek ke baad ek ek string `t` me likh deta hai, beech me kuch nahi. Kisi ko nahi pata ki ek swipe kahan ruka aur agla kahan se shuru hua.

`t` ki ek **reading** use tukdon me kaatne ka tareeka hai jisme har tukda `p` ki beginning ya `p` ki ending ho. Do readings alag hain agar unke cut ki jagahon ke sets alag hain. Jo tukda beginning bhi hai aur ending bhi, usse do readings nahi banti.

**`t` ki readings gino, modulo `1000000007`.**

Function `countCuts(p, t)` likho (Python aur C me: `count_cuts`).
