## Samasya

**Ek saved swap shuffle bahut baar lagao aur seating batao.**

```text
Input   Output
4 2     2 4 3 1
2 3 1
```

Draws seat 4 ko 2 se, seat 3 ko khud se aur seat 2 ko 1 se swap karte hain, to 4 1 3 2 milta hai. Wahi movement ek baar aur lagane se 2 4 3 1 milta hai.

## Samasya samjho

- `d_i` wo seat hai jisse seat `i` swap hoti hai, aur wo khud `i` bhi ho sakti hai.
- Swaps seat `n` se seat 2 tak chalte hain.
- `rounds` 0 ho sakta hai, tab koi nahi hilta.

> **Note:** Draws kabhi nahi badalte, isliye har round logon ko bilkul ek hi tarah se idhar udhar karta hai.

## Hal tak pahuncho

### Example 1: teen ka ek circle

3 seats lo, draws 1, 1. Seat 3 ko 1 se swap karne par 3 2 1, phir seat 2 ko 1 se swap karne par 2 3 1. Yaani har round seat 1, seat 2 se leti hai, seat 2, seat 3 se, aur seat 3, seat 1 se. 3 rounds ke baad sab ghar par.

**Kyun ye example?** Saari seats ek hi circle par hain, isliye dikhta hai ki sirf rounds ka remainder matter karta hai.

### Brute force

Har round ke saare swaps dobara karo. Ye n guna rounds steps hain, jo 10^18 rounds par kabhi khatam nahi honge.

### Optimal

Swaps ek baar list 1 se n par chalao. Nateeja `come[s]` batata hai ki seat `s` ko kaunsi seat bharti hai. Kisi bhi seat se `come` follow karo to wahin lautte ho, to seats circles me bat jaati hain. `rounds` steps ke baad length L wale circle ki position k wali seat ko wo milta hai jo position `(k + rounds) % L` se shuru hua tha. Har seat ek baar.

## Code likho

Input padho, `seatingAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:contest-hall-same-draws-every-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `rounds` ko 32-bit number me kaat dena, ya circle ko ulti taraf khiskana.

**Baar baar lagne wala fixed shuffle bas uske cycles hain, har ek kuch steps ghuma hua.**
