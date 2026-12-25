## Samasya

**Batao lamp abhi kya dikhata hai aur use badalne ke liye sabse kam kitne switch flips chahiye.**

```text
Input     Output
5         0 1
1 1 2 2
OA000
```

Har switch off hai, to part 2 aur part 1 dono 0 dete hain. Part 1 ko bas ek input 1 chahiye, aur switch 3 ek flip me ye kar deta hai.

## Samasya samjho

- Sirf switches flip ho sakte hain, box apni tarah nahi badalte.
- Switch theek wahi part hai jisme kuch feed nahi hota.
- Lamp ki value part 1 ki value hai.

> **Note:** Har part sirf ek box ko feed karta hai, to ek input ke neeche ke flips doosre input ko nahi chhedte.

## Hal tak pahuncho

### Example 1: do O boxes ke upar ek A box

Ek A box me do O boxes hain, har ek me do off switches. 1 dikhane ke liye dono O boxes ko 1 dena hai. Har ek ko ek flip chahiye, to box ko 2 flips. 0 dikhane ke liye kuch nahi chahiye.

**Kyun ye example?** Isse dikhta hai ki A box cost jodta hai, jabki O box sabse chhoti leta hai.

### Brute force

Flip karne ke switches ka har set try karke lamp dobara nikalo. 20 switches par hi das lakh sets hain, aur yahan hazaron switches ho sakte hain.

### Optimal

Har part ke liye do numbers nikalo: `zero`, use 0 banane ke sabse kam flips, aur `one`, 1 banane ke. Off switch ka `zero = 0` aur `one = 1` hai; on switch ka ulta. A box ko 1 dene ke liye saare inputs 1 chahiye, to unke `one` jodo; 0 ke liye ek input 0 kaafi hai, to sabse chhota `zero` lo. O box iska ulta hai. Kyunki `up[i] < i`, n se 1 tak ek pass kaafi hai.

## Code likho

Input padho, `fewestSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-alarm-lamp-fewest-swit-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har galat input ke liye ek flip ginna, jabki wo input ek box ho sakta hai jise kai flips chahiye.

**Choices wale tree me har possible value ki keemat rakho aur upar jodte jao.**
