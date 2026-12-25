## Samasya

**Island 1 se har island tak kam se kam time nikaalo jab lagataar do rides ek company ki nahi ho sakti.**

```text
Input      Output
4 4        4 9 11
1 2 1 4
2 3 2 5
1 3 1 20
3 4 1 2
```

Island 1 se company 1, island 2 par minute 4 me. Company 2 se island 3 par minute 9. Phir company 1 dobara allowed hai aur island 4 par 11.

## Samasya samjho

- Route dono taraf chalta hai.
- Sirf padosi rides compare hoti hain.
- Islands aur routes repeat ho sakte hain.

> **Note:** Rule ki wajah se sabse tez pahunch aage ke liye bekaar ho sakti hai, jabki dheemi wali nahi.

## Hal tak pahuncho

### Example 1: dheema arrival jo kaam aata hai

Company 1 island 2 par minute 1 me pahunchati hai. Company 2, island 3 ke raaste, minute 2 me. Island 4 ka route company 1 ka hai aur 1 minute leta hai. Pehla arrival use nahi le sakta, doosra le sakta hai, to island 4 par 3 minutes.

**Kyun ye example?** Isse dikhta hai ki har island ka ek best time kaafi jaankari nahi hai.

### Brute force

Har route aur direction ko aakhri ride maan kar time rakho aur saare jodon ko baar-baar relax karo. Ye routes me quadratic hai.

### Optimal

Ek island par alag companies wale do sabse jaldi arrivals lo. Agle route ki ek hi company hai, to in dono me se kam se kam ek use le sakta hai, aur wo kisi bhi allowed teesre se late nahi. To har island ko zyada se zyada do baar expand karna hai. (time, island, company) par Dijkstra chalao. Arrival chhod do jab island ke do ho chuke hon, ya company pehle wale jaisi ho. Island 1 ko sirf apna start chahiye, jo har company allow karta hai.

## Code likho

Input padho, `quickest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:never-the-same-ferry-company-t-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: same company hone par bhi do best times rakhna. Tab doosra kuch nahi jodta.

**Jab rule sirf aakhri step dekhta ho, to alag aakhri step wale do best jawab rakho.**
