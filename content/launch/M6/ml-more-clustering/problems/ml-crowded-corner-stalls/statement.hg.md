Shehar ke map par chai ke stalls khade hain. Kuch kone bheed wale hain, kuch stalls akele hain.

Ek stall ke **neighbours** wo saare stalls hain jo seedhi line mein usse **zyada se zyada** `eps` door hain. Stall khud bhi apna neighbour hai. Do stalls ek hi jagah par ho sakte hain.

Har stall ko ek letter milta hai:

- `C` (bheed wala): uske kam se kam `need` neighbours hain, khud ko gin kar
- `B` (kinare wala): wo bheed wala nahi hai, par uska kam se kam ek neighbour hai jo bheed wala hai
- `N` (akela): dono mein se kuch nahi

Khabar shehar mein phailti hai. Ek step mein wo ek **bheed wale** stall se uske saare neighbours tak jaati hai. Jo stall bheed wala nahi, wo khabar sun sakta hai par aage nahi deta. Khabar stall `start` se shuru hoti hai (ginti 0 se).

**`read_stalls(points, eps, need, start)` likho.** `points` `(n, 2)` shape ka integer array hai. Stalls ke kram mein `n` letters ki string return karo, aur un stalls ki ginti jo ant tak khabar sun lete hain. Shuru wala stall bhi gina jaata hai. Agar shuru wala stall bheed wala nahi hai, to khabar wahan se nikalti hi nahi, aur ye ginti 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
