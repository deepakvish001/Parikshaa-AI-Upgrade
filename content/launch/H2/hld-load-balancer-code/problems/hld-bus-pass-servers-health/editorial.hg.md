## Samasya

**Checks se har server ki sehat jaano, aur har request ko agla in server do.**

```text
Input          Output
14             p1
2 2 p1 p2 p3   p3
bad p2         p1
bad p2         p3
pass           p1
pass           p2
pass           p3
good p2
bad p2
good p2
pass
good p2
pass
pass
pass
```

`p2` 2 bure jawab ke baad out hota hai, aur requests `p1` aur `p3` par jaati hain. Good, bad aur good jawab use out hi rakhte hain. Agla good lagataar 2 poore karta hai, aur baari phir `p2` tak aati hai.

## Samasya samjho

- Jawab ya to abhi ke state se mel khaata hai ya uske khilaaf hota hai.
- Bahar jaane aur wapas aane ki limit alag hai, kyunki dono taraf galat kadam ka nuksaan alag hai.
- Baari poori list ki hai, isliye ek server out ho to baaki nahi hilte.

> **Note:** `check` baari ko nahi hilata, aur `pick` kisi server ki sehat nahi badalta.

## Hal tak pahuncho

### Example 1: ek server jo khud pakka nahi

`n` 2 aur `m` 3 lo, aur jawab bad, bad, good, good, bad, good, good, good. Doosra bad server ko out karta hai. 2 good ginti 2 tak le jaate hain, bad use 0 karta hai, aur sirf aakhri 3 use wapas laate hain.

**Kyun ye example?** Ek hi achhe jawab ko saboot maante to ye server teesre jawab par hi baari me wapas hota, aur agle bure jawab ke samay bhi wahin hota.

### Brute force

Har server ki poori history rakho aur har request par use phir chalao. 2000 lines par ek jawab ke liye hazaaron kadam, jabki sirf aakhri kuch jawab maayne rakhte hain.

### Optimal

Har server ka state rakho aur us state ke khilaaf jawabon ki ek ginti. Mel khaane wala jawab use 0 karta hai. Khilaaf wala 1 jodta hai, aur limit par state palatta hai aur ginti 0 se shuru hoti hai. `pick` baari se poori list par chalta hai, aur koi in na ho to sabko maan leta hai.

## Code likho

Ek `Healthy` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per check, O(s) per request with s servers hai aur extra space O(s) hai.

Aam galti: Har check fail ho to saari requests mana kar dena. Aksar checker ya uska network bimaar hota hai, saare servers ek saath nahi; tab baari se bhejne me kam jaata hai, aur mana karne me sab kuch.

**Sehat ka badlaav lagataar kai jawab ke baad hi maano, aur checker sabko mara hua bataye to checker par shak karo.**
