Har second tay karo ki ruke hue texts mein se kaunse jaayenge, taaki callers ko jaldi mile aur notices bhi pahunchein.

Baadh ki helpline un logon ko sabse paas ke shelter ka text bhejti hai jo **abhi phone par hi hain**. Usi account se 80,000 notices bhi jaate hain. "Callers hamesha pehle" tab fail hua jab notices minute kha chuke the, aur khaali rakhi jagah raat mein bekaar gayi.

**Class `Line(limit, kept, late, patience)` likho.** Har second program pehle har naye job ke liye `add(job, now)` call karta hai aur phir ek baar `send(now)`. `job` ek dict hai jisme `"id"` aur `"kind"` hain; kind `"caller"` ya `"notice"` hota hai.

1. Ghadi ke ek minute mein zyada se zyada `limit` texts jaate hain. Minute second `0`, `60`, `120` waghairah par shuru hote hain.
2. Caller ka text turant aage ki line mein lagta hai. Notice peeche ki line mein lagta hai; `patience` second rukne ke baad, yaani second `added + patience` par, wo aage ki line mein aa jaata hai.
3. Aage ki line usi kram se chalti hai jisme jobs usme lage. Ek hi second mein lage hon to jo pehle add hua wo pehle jaata hai. Ye line minute ki har khaali jagah use kar sakti hai.
4. Peeche ki line tabhi chalti hai jab aage ki line khaali ho, usi kram se jisme notices add hue. Har notice ko jaane se pehle is minute mein **`kept` se zyada** khaali jagah chahiye.
5. Minute ke aakhri `late` seconds mein (`now % 60 >= 60 - late`) kuch bachakar nahi rakha jaata, aur ek khaali jagah kaafi hai.

**`send` un ids ki list return karta hai jo is second mein jaati hain, apne kram mein**: jitni ye rules allow karte hain.
