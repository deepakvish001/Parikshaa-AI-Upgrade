## Samasya

**Ek jaise vyavahaar wale do stores banao aur ek test jo achhe store ko kharab se alag kar sake.**

```text
Input          Output
9              55
save zoya 40   asha zoya
save asha 15   no
save zoya 55   3 + zoya 55
find zoya      ok
names          replace
remove ravi
lines
check map
check old
```

Dono stores ek hi jawab dete hain, isliye har jawab ek baar chhapta hai. Log mein har save ki ek line hai aur nakaam remove ki koi nahi.

## Samasya samjho

- Caller sirf `MemberRepository` jaanta hai; peeche kaunsa store hai ye wahan tay hota hai jahan program joda jaata hai.
- Log batata hai kya hua, map batata hai abhi kya hai.
- `firstBroken` sirf interface jaanta hai, isliye wo un stores ko bhi parakh sakta hai jo abhi kisi ne likhe nahi.

> **Note:** Isi ko contract test kehte hain: interface ka vaada, code mein likha hua. Jo store use tode wo baaki ki jagah nahi le sakta.

## Hal tak pahuncho

### Example 1: ek member jo paise deta hai aur phir chala jaata hai

Log mein om ka 9 ka save, om ka 2 ka save aur om ka remove hai. Naya store unhe chalata hai: 9, phir 2, phir gaya, isliye jawab `-1` hai. Jo store remove chhod de wo 2 kehta hai, us member ke liye jo jaa chuka hai.

**Kyun ye example?** Isse dikhta hai ki har line apne kram mein maayne rakhti hai.

### Brute force

Har sawaal par poora log padho. Sahi hai, par 2000 lines par har chhota sawaal sabko padhta hai.

### Optimal

`LogRepository` ke paas apni ek `MapRepository` ho. Constructor log ko ek baar usme chalata hai. Uske baad har badlaav map aur log dono mein jaata hai. Tab `find` aur `names` ke rules ek hi jagah rehte hain. Contract test interface ko call karta hai aur dekhta hai ki baad mein kya dikhta hai.

```text
                          «interface»
   RepositoryContract --> MemberRepository
   firstBroken            save, find, remove, names
                            ^         ^
                            |         |
                  MapRepository    LogRepository --> «interface»
                    ^                                Log
                    |                                append, lines
          Zero, Liar, Old, Keep, Adding
          (the program's faulty stores)
```

## Code likho

Ek `LogRepository` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) for a call, O(n) to open hai aur extra space O(n) hai.

Aam galti: Bahut naram contract test: wo pehle se kram wale naam save karta hai, ya `remove` ka jawab bina dekhe maan leta hai. Kharab stores usse paas ho jaate hain.

**Vaada ek baar test mein likho, aur har store se use saabit karwao.**
