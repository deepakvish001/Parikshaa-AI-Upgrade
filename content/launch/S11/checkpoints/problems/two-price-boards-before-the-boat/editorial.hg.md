## Samasya

**Zyada se zyada do price boards aapas me badlo taaki pakka milne wala bhaav sabse bada ho.**

```text
Input           Output
7               8
1 1 2 2 3 3
HSSMMMM
0 0 0 8 8 3 4
```

Baaya fork 8 deta hai aur daaya sirf 4. Do 8 wale boards me se ek faaltu hai, to wo daayin taraf ja sakta hai.

## Samasya samjho

- `S` forks par tum chunte ho, `H` forks par harbour master chunta hai.
- Boards kisi ke chalne se pehle badle jaate hain.
- Sirf bhaav poocha hai, docks ka pair nahi.

> **Note:** Agar koi bhaav pakka ho sakta hai, to usse chhota har bhaav bhi ho sakta hai. Isliye us par search kar sakte hain.

## Hal tak pahuncho

### Example 1: do zaroori boards

Master ek 1 wale dock aur apne ek fork ke beech chunta hai, jiske do docks 9 wale hain. 9 paane ke liye ek 9 pehle dock par le jaana hoga, par dono 9 docks zaroori hain. Jawab 1 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki achha board hamesha hataya nahi ja sakta, chahe doosra dock uske liye bilkul sahi ho.

### Brute force

Docks ka har pair try karo aur game dobara khelo. Karib 50000 docks par ye hazaar million se zyada games hain, bahut slow.

### Optimal

Bhaav `x` par binary search karo, aur jis dock par kam se kam `x` ho use achha kaho. Neeche se upar nikalo ki har point par kaun jeetta hai aur winning plan ko wahan kam se kam kitne achhe docks chahiye: dock ko 1, tumhara fork jeetne wale channels me sabse chhota leta hai, master ka fork sabko jodta hai. Root pehle se jeet raha ho to ruk jao. Warna ek bura dock achha banna chahiye. Root se haarne wale points par neeche utro. Tumhare fork par har channel khula hai. Master ke fork par channel tabhi khula hai jab wo akela haarne wala ho, aur baaki channels ki need jud jaati hai. Jis bure dock tak judi hui need achhe docks ki ginti se kam ho, wahan ek achha dock faaltu bachta hai, aur wahi apna board deta hai.

## Code likho

Input padho, `bestPrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-price-boards-before-the-bo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf ye dekhna ki bura dock root palatta hai, aur bhool jaana ki doosra dock apna achha board kho deta hai.

**Ek adla-badli me ek faayda aur ek nuksaan hai: saabit karo ki faayda game palatta hai aur koi nuksaan bekaar hai.**
