## Samasya

**Ticket ke wo alag alag rotations gino jo khud ticket se bade hain.**

```text
Input   Output
5       3
23145
```

`23145` ke paanch ghumav hain, sab alag. `31452`, `45231` aur `52314` bade hain, to jawab 3 hai.

## Samasya samjho

- Sab numbers me `n` digits hain, to text order hi number order hai.
- Aage ke zero rakhe jaate hain.
- Ek value ek hi baar gini jaati hai, chahe kitni jagah se dikhe.

> **Note:** Agar `i` jagah ghumane se ticket wapas milta hai, to har agla ghumav kisi pehle wale ko repeat karta hai.

## Hal tak pahuncho

### Example 1: repeat hote block wala ticket

`121212` lo. 1 ghumane par `212121` milta hai, jo bada hai. 2 ghumane par ticket wapas aata hai. To yahan se ghumav repeat hote hain, aur jawab 1 hai, 3 nahi.

**Kyun ye example?** Values ke bajaye jagah ginne par yahan 3 aata.

### Brute force

Saare `n` ghumav banao, set me daalo aur compare karo. Ye `n` digits ki `n` strings hain, yahan lagbhag 1.6·10^11 characters.

### Optimal

Ghumav `i`, `s + s` ka wo tukda hai jo `i` se shuru hota hai aur `n` lamba hai. `s + s` ka Z-array batata hai ki wo ticket se kitne digits share karta hai. Agar kam se kam `n`, to ghumav ticket ke barabar hai: ruk jao, ab ghumav repeat honge. Warna agla digit tay karta hai kaun sa number bada hai. Rukne se pehle sab ghumav alag hain, to har bada wala 1 jodta hai.

## Code likho

Input padho, `biggerRotations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-drum-bigger-ticket-num-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `n` minus sabse lambe border ko repeat length maan lena bina check kiye ki wo `n` ko divide karta hai, jaise `12121` me.

**String ko dugna karne se har rotation ek substring ban jaata hai, aur ek Z-array sabko compare kar deta hai.**
