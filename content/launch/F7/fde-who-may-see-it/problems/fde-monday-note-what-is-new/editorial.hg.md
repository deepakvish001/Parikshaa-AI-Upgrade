## Samasya

**Ek reader ko batao ki pichhle note ke pal se ab kya alag hai, aur kya uske quotes ab bhi sahi hain.**

```text
Input
1
{"person": "leela", "then": {"groups": {"@land": ["leela"]}, "files": {"F-1": {"readers": ["@land"], "parts": {"1": "the land is 4 acres", "2": "rent unpaid"}}, "F-2": {"readers": ["leela"], "parts": {"1": "possession in 1998"}}}}, "log": [{"do": "add", "file": "F-3", "readers": ["@land"], "parts": {"1": "no witness"}}, {"do": "delete", "file": "F-2"}], "sources": [["F-1", "2"]]}

Output
{"changed": {}, "gone": ["F-2"], "new": ["F-3"], "note": "holds", "sources": [["F-1", "2"]]}
```

`F-3` land team ke liye daali gayi, aur Leela usme hain: new. `F-2` delete hui: gone. `F-1` ka quote kiya hua part 2 waisa hi hai, isliye note holds hai.

## Samasya samjho

- Log raasta hai, khabar uske do siron ke beech ka farq hai.
- File firm mein nayi hue bina bhi kisi person ke liye nayi ho sakti hai.
- Quote apne text se milta hai; uska number khisak sakta hai.

> **Note:** Har jawab ke saath haalat, ya kam se kam har quote kiye text ka fingerprint, sambhal kar rakho. Uske bina ye sawaal baad mein hal nahi hota.

## Hal tak pahuncho

### Example 1: makaan maalik jo mahine mein ek baar building ka notice board dekhta hai

Tab: sheet A, parts `x` aur `y`. Log: `A` ka part 1 `z` banta hai, phir wapas `x`; part 2 cut hota hai; part 4 ko `y` milta hai. Parts 2 aur 4 changed hain. Part 2 ka quote ab part 4 mein hai, isliye wo ab bhi sahi hai.

**Kyun ye example?** Log ki kuch lines ek jagah koi nishaan nahi chhodti aur doosri jagah do.

### Brute force

Haalat ko mat chhuo aur log se, ant se peeche ki taraf, poocho ki har reader aur har part ke baare mein aakhri baat kisne kahi. Sahi hai, par har chhote sawaal ke liye log dobara padha jaata hai.

### Optimal

Purani haalat ki poori copy banao aur log us par line-dar-line lagao. Nikalo ki person tab kaunsi files khol sakta tha aur ab kaunsi. Sets ka farq `new` aur `gone` deta hai, aur dono mein maujood files part-dar-part milayi jaati hain. Har quote ke liye pehle purani jagah dekho, phir usi text wala sabse chhota part.

## Code likho

Input padho, `news` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l + files · parts) per case hai aur extra space O(files · parts) hai.

Aam galti: Sirf bahar wale dict ki copy banana. Andar ke parts saajhe rehte hain, log dono siron ko badal deta hai, aur milane par kuch nahi milta.

**Sab lagao, phir dono siron ko poochhne wale ki nazar se milao.**
