## Samasya

**Ek saajhe stock se aise becho ki ginti aur paisa hamesha mel khaayein.**

```text
Input         Output
6             1960
add late 10   -1
sell late 4   -1
sell late 7   6
sell noon 1   1960
left late
taken
```

490 ke chaar tickets 1960 ke hue, aur 6 bache. Saat zyada hain, isliye kuch nahi bikta aur kuch nahi badalta.

## Samasya samjho

- Jude hue tickets hamesha bache hue aur bike hue tickets ka jod hain.
- Daam sale se pehle ki ginti ka hai, isliye do sales mein ek hi ginti matlab ek ne doosri ko dekha hi nahi.
- Mana hui sale koi nishaan nahi chhodti.

> **Note:** Jo baat tab hamesha sach ho jab andar koi na ho, jaise pehla point, use invariant kehte hain.

## Hal tak pahuncho

### Example 1: `fair` ke 3 tickets, aur do kharidaar jinhe 2-2 chahiye

Bina lock ke dono 3 padhte hain aur dono sochte hain ki kaafi hain. Dono 497 ke hisaab se dete hain, aur ginti -1 par khatam hoti hai. Lock ke saath pehla 994 deta hai aur 1 bachta hai. Phir doosra 1 padhta hai aur use `-1` milta hai.

**Kyun ye example?** Teen tickets ek kharidaar ke liye kaafi hain, do ke liye nahi.

### Brute force

Padho, milao, ghatao, jaise ek thread ke liye. Phir bheed wo tickets bech deti hai jo hain hi nahi, aur jahan ginti kismat se sahi ho wahan bhi paisa galat hota hai.

### Optimal

Ginti aur paisa ek class mein ek mutex ke peeche hain, kyunki ek sale dono badalti hai. `sell` pehli baar dekhne se pehle lock leta hai aur ant tak rakhta hai. `left` aur `taken` bhi lock lete hain, isliye aadhi sale kisi ko nahi dikhti.

```text
  thread 1 --+
  thread 2 --+--> TicketStock ------------> «interface» PriceList
  thread 3 --+    - mutex                     priceOf(show, left)
                  - show -> left                     ^
                  - money                            |
                  add, sell               RisingPrice (the program's)
                  left, taken
```

## Code likho

Ek `TicketStock` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log s) for a sale hai aur extra space O(s) hai.

Aam galti: Ginti ko atomic bana kar baaki chhod dena. Tab har ghatana safe hai, par uske pehle ki jaanch aur baad ka paisa uska hissa nahi.

**Jo saath badalta hai, use saath bachao.**
