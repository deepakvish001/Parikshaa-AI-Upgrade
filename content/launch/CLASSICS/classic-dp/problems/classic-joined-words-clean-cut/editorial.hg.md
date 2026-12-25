## Samasya

**Batao ki text poora list ke words me kat sakta hai ya nahi, har word jitni baar chaho.**

```text
Input          Output
bagpenbagink   yes
3
bag pen ink
```

Tukde bag, pen, bag aur ink milkar poora text banate hain, aur sab list me hain, to jawab yes hai.

## Samasya samjho

- Tukde order me hone chahiye aur har letter ek hi baar cover ho.
- Word dobara aa sakta hai, aur kuch words bina use ke reh sakte hain.

> **Note:** Ek pehla word chun lena aage ka raasta band kar sakta hai, isliye ek hi choice par rukna safe nahi.

## Hal tak pahuncho

### Example 1: sabse lamba word ek jaal hai

Text `abcd` lo aur words `abc`, `ab`, `cd`. Pehle `abc` kaato to `d` bachta hai, jo word nahi. Pehle `ab` kaato to `cd` bachta hai, jo word hai, to jawab yes.

**Kyun ye example?** Ye dikhata hai ki turant sabse lamba word lene se sahi jawab chhoot sakta hai.

### Brute force

Shuru me har word try karo aur baaki par wahi karo. Ek hi bacha hua hissa baar baar solve hota hai. Words `a`, `aa`, `aaa` aur bahut saare a ke baad b wale text par tries lagbhag har letter par double hoti hain.

### Optimal

Sirf position matter karti hai, waha tak kaise pahunche ye nahi. To har prefix length ko ek hi baar mark karo. Length 0 possible hai. Har end p ke liye 20 tak ki word length dekho: agar p minus wo length possible hai aur aakhri letters word hain, to p possible hai. Kul 1000 guna 20 checks se zyada nahi. Interviewer aage saare sentences ya substring bachane ke liye trie pooch sakta hai.

## Code likho

Input padho, `canSplit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-joined-words-clean-cut-run]]

Time complexity O(n · L²), L is the longest word hai aur extra space O(n + total letters of the words) hai.

Aam galti: Greedy tarike se kaatna, ya baaki fail hone par wapas na aana. Ek aur galti har word ko sirf ek baar dena.

**Jab sirf position matter kare, to har position ke liye ek true ya false yaad rakho.**
