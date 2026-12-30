## Samasya

**Transfers ki aisi book rakho jo tab bhi sahi rahe jab server save ke aas-paas band ho jaaye aur member transfer phir bheje.**

```text
Input                    Output
7                        ok
move t1 bank sita 500    crash
crash after              ok
move t2 sita gauri 500   sita 0
move t2 sita gauri 500   gauri 500
balance sita             short
balance gauri            entries 4 sum 0
move t3 sita gauri 10
```

`t2` save hota hai, phir server jawab dene se pehle band ho jaata hai. Repeat se paisa doosri baar nahi hilna chahiye, isliye book me 4 entries hain: 2 `t1` ki aur 2 `t2` ki.

## Samasya samjho

- Saari entries ka jod hamesha 0 hota hai. Na ho, to aadha transfer likha gaya hai.
- Crash ke baad member ko kuch pata nahi. Save se pehle ka crash aur baad ka crash bahar se ek jaise dikhte hain.
- `short` koi nishaan nahi chhodta, isliye wahi `id` baad me safal ho sakti hai.

> **Note:** Memory ka balance sirf copy hai. Asli book disk hai.

## Hal tak pahuncho

### Example 1: wahi crash, 2 lines ke saath

Sita ke paas 80 hain aur wo `t9` se Lata ko 50 deti hai. Maan lo entries 2 lines me save hoti hain aur server pehli ke baad band hota hai. Disk kehti hai Sita 30, Lata 0. Repeat ko disk par `t9` milta hai aur wo `ok` kehta hai. 50 rupaye gayab.

**Kyun ye example?** Id dhoondhne se ye theek nahi hota. Id wahan hai, par uske peeche ka kaam aadha hai.

### Brute force

Har sawaal par disk ki saari entries jodo. Ye bhi sahi hai, par 2000 lines par har jawab poori book padhta hai.

### Optimal

Id aur dono entries ke saath ek line save karo. Shuru me saari lines ek baar padho, aur ids ka set aur har naam ka jod banao. `transfer` me pehle id dekho, phir balance, phir append karo, aur memory sabse ant me badlo.

## Code likho

Ek `Ledger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, O(q) after a crash hai aur extra space O(q) hai.

Aam galti: Pehle balance poochna. Jis transfer ne aakhri rupaya liya, uske repeat ko tab `short` sunai deta hai, aur member nayi id se paisa phir bhejta hai.

**Asar aur asar ka saboot ek hi atomic save me rakho.**
