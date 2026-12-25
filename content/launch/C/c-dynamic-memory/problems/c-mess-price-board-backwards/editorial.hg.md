## Samasya

**Theek size ka block kaise banate ho, use ulta bharte ho aur wapas karte ho?**

```text
Input        Output
2            35 20 10
3 10 20 35   1 0
0            empty
             0 0
```

Pehle din prices 10, 20, 35 hain, to board 35 20 10 padhta hai aur band hone tak ek block rehta hai. Doosre din koi block chahiye hi nahi.

## Samasya samjho

- Board ka size din padhne ke baad hi pata chalta hai.
- Har din ki doosri line board lagte waqt aur band karne ke baad ki ginti dikhati hai.

> **Note:** bina item wale din koi block nahi lena.

## Hal tak pahuncho

### Example 1: chaar prices ka board

Prices 4, 8, 6, 2 lo. Chaar integers ko `4 * sizeof(int)` bytes chahiye, to `take` ko wahi number milta hai. Position 0 mein position 3 ka price aata hai, yaani 2. Phir 6, 8 aur 4 aate hain. Driver board print karta hai aur ginti padhta hai, jo 1 hai. `close_board` block `give_back` ko deta hai aur ginti phir 0 ho jaati hai.

**Kyun ye example?** isme block ki poori life dikhti hai: maanga, bhara, padha, wapas kiya.

### Brute force

1000 jagah ka fixed array bhi kisi bhi din ko rakh leta. Chhote dinon mein jagah waste hoti hai, aur jab sabse bada size pehle se pata na ho to wo kaam nahi aata.

### Optimal

`malloc` utne bytes ka block deta hai jitne tum maangte ho, yahan `take` ke through. Ginti ko `sizeof *board` se guna karo taaki size type ke hisaab se sahi ho. Pointer array jaisa chalta hai, to `board[i]` mein `price[n - 1 - i]` bharo. Function se lautne ke baad bhi block zinda rehta hai, isliye caller use padh sakta hai. Board band hone par `give_back` use free karta hai. Jo block kabhi free na ho wo leak hai.

## Code likho

Input padho, `make_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) a day hai aur extra space O(n) hai.

Aam galti: `n` integers ki jagah `n` bytes maangna, ya raat ko block wapas karna bhool jaana.

**Har liye hue block ko theek ek baar wapas karo.**
