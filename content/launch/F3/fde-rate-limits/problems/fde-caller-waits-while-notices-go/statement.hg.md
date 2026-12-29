Log baadh ki helpline par phone karte hain aur sabse paas ka shelter poochte hain. Operator button dabata hai, aur pata text mein aata hai **jab caller abhi phone par hi hai**. Usi account se 80,000 notices bhi jaate hain, aur shukravaar ko callers ne apne text ke liye chaar minute intezaar kiya. Tumhara pehla ilaaj, "callers hamesha pehle", kam kaam aaya: caller ke phone karne se pehle hi notices minute kha chuke the. Doosra, "kuch jagah khaali rakho", raat mein jagah bekaar karta tha, aur busy shaamon mein kuch notices kabhi gaye hi nahi. Ab tum poora rule likhte ho.

**Class `Line(limit, kept, late, patience)` likho.** Har second program pehle har naye job ke liye `add(job, now)` call karta hai aur phir ek baar `send(now)`. `job` ek dict hai jisme `"id"` aur `"kind"` hain; kind `"caller"` ya `"notice"` hota hai. `send` un ids ki list return karta hai jo is second mein jaati hain, apne kram mein.

1. Ghadi ke ek minute mein zyada se zyada `limit` texts jaate hain. Minute second `0`, `60`, `120` waghairah par shuru hote hain.
2. Ek aage ki line hai aur ek peeche ki. Caller ka text turant aage ki line mein lagta hai. Notice peeche ki line mein lagta hai; jab wo `patience` second ruk chuka ho, yaani second `added + patience` par, wo aage ki line mein aa jaata hai.
3. Aage ki line usi kram se chalti hai jisme jobs usme lage. Do ek hi second mein lage hon to jo pehle add hua wo pehle jaata hai. Ye line minute ki har khaali jagah use kar sakti hai.
4. Peeche ki line tabhi chalti hai jab aage ki line khaali ho, usi kram se jisme notices add hue. Har notice ko jaane se pehle is minute mein **`kept` se zyada** khaali jagah chahiye. Minute ke aakhri `late` seconds mein (`now % 60 >= 60 - late`) kuch bachakar nahi rakha jaata, aur ek khaali jagah kaafi hai.

Har second `send` utne texts jaane deta hai jitne ye rules allow karte hain.
