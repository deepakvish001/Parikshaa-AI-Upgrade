## Samasya

**Wo pehla second batao jab cart station n par ho aur dohrane wale robot se kabhi na mile.**

```text
Input     Output
3 2 4     3
1 0 0
1 2
2 3
3 2 3 1
```

Cart second 1 par station 2 me nahi ja sakta, to station 1 ki bay use karta hai. Phir do drives use second 3 par station 3 le jati hain.

## Samasya samjho

- Robot ka poora tour pata hai, to kuch bhi random nahi.
- Bay hi wo jagah hai jahan cart ek second nikal sakta hai.
- Milna matlab ek hi station, ya lane ke ends ki adla-badli.

> **Note:** Lane ko hamesha ulti taraf bhi chala sakte hain, to bina bay ke bhi cart time nikal sakta hai.

## Hal tak pahuncho

### Example 1: ek triangle jo ek extra chakkar leta hai

Stations 1, 2, 3 triangle banate hain aur 3 se target 4 judta hai, koi bay nahi. Robot second 3 par 4 ko roke, to cart triangle ghoom kar station 3 par baad ke second me dobara aata hai. Wo doosri visit nayi halat hai, kyunki robot apne tour me kahin aur hai.

**Kyun ye example?** Isse dikhta hai ki sirf station yaad rakhna kaafi nahi ki kya try ho chuka.

### Brute force

Un stations ka set rakho jahan cart ho sakta hai, aur har second n·L tak update karo. Ye 100000 seconds tak hai, har ek me saari lanes, bahut slow.

### Optimal

Robot ki jagah sirf second mod L par tiki hai. To jodi (station, second mod L) aage ka sab tay karti hai. Aisi jodiyan zyada se zyada 100000 hain. Un par breadth first search chalao: har state se har padosi, aur bay ho to khud station bhi try karo. Move reject karo agar naye second par robot wahan hai, ya dono lane ke ends badal rahe hain. Station n par pehli pahunch hi sabse jaldi hai.

## Code likho

Input padho, `fastestCart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:transfer-cart-past-cleaning-ro-run]]

Time complexity O((n + m) · L) hai aur extra space O(n · L) hai.

Aam galti: har station ka ek hi visited mark rakhna. Isse zaroori baad wali visits kat jati hain.

**Jab duniya ka koi hissa dohrata hai, to uska phase state me daalo.**
