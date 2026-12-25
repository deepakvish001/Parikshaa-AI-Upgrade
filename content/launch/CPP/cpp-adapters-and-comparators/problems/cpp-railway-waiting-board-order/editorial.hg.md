## Samasya

**Aisa order kaise likhte hain jahan ek key sirf kuch items ke liye matter karti hai?**

```text
Input       Output
6           yes
B 11 25 1   yes
B 12 70 5   yes
B 13 40 1   12
F           3
P 13        2
P 11
```

Passenger 12 akela senior hai, isliye wo pehla hai. Passenger 11 aur 13 ka stamp same hai, to chhota pnr aage aur 13 teesra hai.

## Samasya samjho

- Age `60` wala senior hai.
- Do non-seniors ke beech age dekhni hi nahi hai.

> **Note:** `set` ke paas do items ko alag pehchanne ka koi aur tareeka nahi: sirf tumhara comparator.

## Hal tak pahuncho

### Example 1: mila jula group

Pnr 2 (age 45, stamp 3), pnr 6 (age 20, stamp 1) aur pnr 8 (age 66, stamp 9) book karo. Passenger 8 senior hai, wo sabse aage. 2 aur 6 ke beech sirf stamp dekhte hain, to 6, 2 se aage. Order 8, 6, 2 hai.

**Kyun ye example?** kam umar wala aage khada hai kyunki usne pehle book kiya.

### Brute force

List rakho; position ke liye gino ki kitne passengers aage hain. Simple hai, par har sawaal ke liye rules dobara likhne padte hain.

### Optimal

Comparator strict weak ordering hona chahiye: koi item apne aap se aage nahi; `a` agar `b` se aage hai to `b`, `a` se aage nahi; order aur "barabar" dono teesre item ke through bhi sahi rehte hain. Steps mein compare karne se ye milta hai: pehle group (senior ya nahi), phir age sirf senior group ke andar, phir stamp, phir pnr. `<=` likhne se item apne aap se aage ho jaata hai aur tab `set` ka behaviour defined nahi rehta. Ant ka pnr saare passengers ko alag rakhta hai.

## Code likho

Ek `Ahead` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: aakhri key chhod dena; tab ek stamp wali do bookings ek ban jaati hain.

**Pehle group, phir group ke andar compare, ant mein unique key.**
