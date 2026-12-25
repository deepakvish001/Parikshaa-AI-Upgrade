## Samasya

**Packets ka sabse sasta chunaav batao jisme saari `k` kismein aa jayein.**

```text
Input       Output
3 3         9
4 2 1 2
6 1 3
9 3 1 2 3
```

Packet 1 aur 2 se teeno kismein 10 me milti hain. Packet 3 akela ye 9 me karta hai.

## Samasya samjho

- Har packet me ek daam aur kismon ka ek set hai.
- Tumhare paas wali kismein ek number me aa jaati hain, har kism ke liye ek bit.
- Jab koi kism kisi packet me nahi, to jawab `-1` hai.

> **Note:** k zyada se zyada 16 hai, to kismon ke sirf 65536 alag set hain.

## Hal tak pahuncho

### Example 1: do aadhe banaam ek poora

2 kismein lo aur packets: kism 1 ka 3, kism 2 ka 4, dono kismon ka 8. Khaali set se {1} 3 me, {2} 4 me aur {1,2} 8 me milta hai. {1} me doosra packet jodne se {1,2} 7 me milta hai. To 8 ki jagah 7 aa jaata hai.

**Kyun ye example?** Isme dikhta hai ki bada set baad me ek chhote set ke raaste sudhar sakta hai.

### Brute force

Har packet ko khareedne ya chhodne ke dono raaste aazmao. 100 packets me ye 2^100 chunaav hain, jo kabhi khatam nahi hote.

### Optimal

Aage ke liye sirf ye maayne rakhta hai ki kaunsi kismein tumhare paas hain. `dp[mask]` ko `mask` wali kismein paane ka sabse kam daam maano. `dp[0] = 0` se shuru karo. Masks ko badhte kram me dekho. Har packet ke liye `mask | covers` kabhi `mask` se chhota nahi hota, to use `dp[mask] + price` se sudhaaro. Jo packet kuch naya nahi deta use chhod do, to koi packet do baar nahi khareeda jaata.

## Code likho

Input padho, `cheapestKit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-kit-cheapest-packets-run]]

Time complexity O(2^k · m) hai aur extra space O(2^k) hai.

Aam galti: har baar har nayi kism ke sabse achhe daam wala packet uthana. Abhi sasta dikhne wala chunaav baad me mehenga packet lene par majboor kar sakta hai.

**Jab kismein bahut kam hon, to kismon ke set ko hi state banao.**
