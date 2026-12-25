## Samasya

**Har naam ka sirf pehla time kaise yaad rakhein, aur naam unke aane ke order mein kaise rakhein?**

```text
Input     Output
3         300
om 300    320
uma 320   300
om 400    om 300
          uma 320
```

`om` ka pehla swipe 300 store karta hai. Uska doosra swipe wahi 300 lautata hai, aur final log mein `om` `uma` se pehle aata hai.

## Samasya samjho

- Har swipe par stored time print hota hai, jo hamesha isi swipe ka time nahi hota.
- Final list pehli baar dikhne ke order mein hoti hai.

> **Note:** "pehla" ka matlab input ka order hai, isliye baad mein aaya chhota time purane ko nahi hatata.

## Hal tak pahuncho

### Example 1: der se aaya message

`log = {}` se shuru karo. Swipe `asha 500`: key nayi hai, to 500 store aur return hota hai. Swipe `asha 100`: key maujood hai, to kuch nahi likha jaata aur 500 return hota hai. Swipe `om 6`: phir nayi key, `asha` ke baad store hoti hai.

**Kyun ye example?** doosre swipe ka time chhota hai, aur isse dikhta hai ki pehli stored value hi jeetti hai.

### Brute force

Pairs ki list rakho aur har swipe par usme dhoondho. Chalta hai, par har khoj poori list par chalti hai, to bahut alag naam hon to slow aur code bhi lamba.

### Optimal

`log.setdefault(name, time)` ek hi call mein dono kaam karta hai. `name` na ho to `time` likhta hai; har haal mein ab stored value lautata hai. Python dictionary keys ko insertion ke order mein bhi rakhti hai, isliye `log.items()` print karne par students apne pehle aane ke order mein milte hain.

## Code likho

Input padho, `note_entry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: har swipe par `log[name] = time` likhna, jisse aakhri time bach jaata hai.

**`setdefault` ek baar likhta hai, overwrite kabhi nahi karta.**
