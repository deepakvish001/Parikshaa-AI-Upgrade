## Samasya

**Listeners ko call ke andar se channel badalne do, bina chal rahe round ko bigaade.**

```text
Input                       Output
9                           yes
actor asha                  yes
actor ravi                  asha:hello ravi:hello asha:bye
join asha                   1
join ravi                   asha:again
act ravi hello leave ravi
act ravi hello say bye
say hello
size
say again
```

Ravi hello sunte hue leave karta hai aur bolta hai. Bye rukta hai, aur uske round ko sirf asha milti hai.

## Samasya samjho

- `hear` paraya code hai. Wo lautne se pehle tumhe wapas call kar sakta hai.
- Do lists hain: abhi kaun andar hai, aur is round mein kaun hai.
- Queue ki wajah se sab log messages ek hi kram mein sunte hain.

> **Note:** Jis code mein khatm hone se pehle phir se ghusa jaaye use re-entrant kehte hain. Observer list ko ye kabhi na kabhi milta hi hai, kyunki listener aksar sunkar leave karta hai.

## Hal tak pahuncho

### Example 1: class ka group

Meena aur Tara andar hain. Meena "test" sunkar "when" bolti hai; Tara "test" sunkar Omkar ko jodti hai. "test" ka round Meena aur Tara ka tha. Ab "when" shuru hota hai, aur wo Meena, Tara aur Omkar ko jaata hai.

**Kyun ye example?** Message bolne aur uska round shuru hone ke beech koi join karta hai.

### Brute force

List par loop chalao aur har ek ko call karo. Python aur JavaScript mein kisi ke leave karne par loop kisi ke upar se kood jaata hai, Java exception deta hai, aur C++ mein iterator toot jaata hai.

### Optimal

`join` aur `leave` asli list ko turant badalte hain. `say` message queue mein daalta hai; round chal raha ho to laut jaata hai. Warna ek ek karke messages leta hai, har ek ke liye list ki copy banata hai aur copy ko batata hai. `OnceListener` ko kuch khaas nahi chahiye: wo leave karta hai aur message aage deta hai, kyunki ab leave karna safe hai.

```text
   Channel ------------------>   «interface»
   join, leave, size    0..*      Listener  <-----------+
   say                          hear(message)           |
    |     ^                      ^         ^            | inner
    |     |                      |         |            |
    |     +------- leave ---- OnceListener-|------------+
    v                                      |
  queue of waiting messages              Actor (the program's)
```

## Code likho

Ek `Channel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) for a round hai aur extra space O(l + waiting messages) hai.

Aam galti: List ki copy banana aur phir har call se pehle poochna ki `abhi andar hai?`. Tab round tay nahi raha: listener kya sunega ye is par tikta hai ki usse pehle kisko bataya gaya.

**Loop mein paraya code call karne se pehle list ki copy banao, aur naye kaam ko apni baari ka intezaar karne do.**
