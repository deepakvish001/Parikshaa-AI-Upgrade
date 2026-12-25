## Samasya

**Wo din gino jinki khapat apne se pehle ke normal dinon ke average se k se zyada upar hai.**

```text
Input            Output
5 5              1
10 12 30 14 16
```

10 aur 12 normal hain. 30 unke average 11 se bahut upar hai, to wo spike hai aur bahar rehta hai. 14 aur 16 ko shaant average se milaate hain aur wo normal hain.

## Samasya samjho

- `use[i]` ek din ki reading hai, kram se.
- Spike ko gino aur phir bhool jao.
- Pehla din kabhi spike nahi ho sakta.

> **Note:** Average tumhare pehle ke faislon par tika hai, isliye use sirf input se nahi nikaal sakte.

## Hal tak pahuncho

### Example 1: lagataar do unche din

k = 1 aur readings 3, 9, 9, 4 lo. Din 2 spike hai, kyunki 9, 4 se zyada hai. Average 3 hi rehta hai, to din 3 bhi spike hai. Din 4 ki value 4 hai, 3 se theek 1 upar, to wo normal hai. Jawab 2 hai.

**Kyun ye example?** Doosra 9 spike sirf isliye hai kyunki pehla 9 average se bahar rakha gaya.

### Brute force

Normal dinon ki list rakho aur har naye din ke liye use jodo. 100000 din par ye karib 5 billion additions hain.

### Optimal

Average ke liye sirf normal dinon ka sum aur ginti chahiye. Har nayi value ke liye `value * days > total + k * days` jaancho. Isse fractions nahi aate. Sach ho to ek spike gino. Warna value ko `total` me aur 1 ko `days` me jodo. Products karib 10^14 tak jaate hain, isliye 64 bit lo.

## Code likho

Input padho, `countSpikes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meter-spikes-against-clean-ave-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har reading ko sum me jodna. Tab ek bada spike average utha deta hai aur baad ke spikes chhup jaate hain.

**Do numbers rakho, aur unhe sirf accepted values badlein.**
