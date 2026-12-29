## Samasya

**Batao ki padhe hue kitne skills sach hain, sach wale kitne padhe gaye, aur kaunsa skill sabse zyada fail hota hai.**

```text
Input
1
{"aliases": {"mig": "mig welding"}, "resumes": [{"key": ["MIG welding", "Grinding"], "read": ["mig", "Grinding"]}, {"key": ["Arc welding", "Grinding"], "read": ["arc welding", "Pipe fitting"]}]}

Output
{"extra": 1, "found": 3, "missed": 1, "most_extra": "pipe fitting", "most_missed": "grinding", "precision": 75, "recall": 75}
```

Dono resumes mein 3 skills mile, 1 extra hai aur 1 chhoota, isliye dono percent 75 hain.

## Samasya samjho

- `precision` Murugan ke pehle dar ka jawab hai, `recall` doosre ka. Dono ke liye ek hi number chhupa deta ki kaunsa ho raha hai.
- Ek skill ki kai spellings ek hi skill hain, dono taraf.
- `None` ka matlab hai ki jaanchne ko kuch tha hi nahi.

> **Note:** Agar `most_missed` mein ek hi skill baar baar upar aaye, to prompt ki ek line ya ek naya alias use theek kar sakta hai. Isiliye report uska naam batati hai.

## Hal tak pahuncho

### Example 1: ek chhoti factory ke teen resumes

1 padhe mein se 1 sahi, 2 mein se 2, 5 mein se 1. Milakar 8 mein se 4, yaani precision 50. 100, 100 aur 20 ka average 73 kehta.

**Kyun ye example?** Ye dikhata hai ki do chhote resumes ek lambe kharab resume ko kaise chhupa dete hain.

### Brute force

Dono taraf ke liye resume aur skill ka har joda likho aur use doosri list mein dhoondho. Ginti sahi hai, par har search poori list par chalti hai.

### Optimal

Har skill ko saaf karke uska naam badlo, phir resume ke do sets banao. Unka common hissa aur dono taraf ka fark hi teen ginti hain. Extra aur missed ke naamon ka counter rakho, aur percent ant mein ek baar nikalo.

## Code likho

Input padho, `skill_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all skills) hai aur extra space O(different skills) hai.

Aam galti: Pehle set banana aur baad mein naam badalna, ya set banana hi nahi. Tab ek resume ke `MIG` aur `GMAW` do baar mile gine jaate hain, aur score asli se achha dikhta hai.

**Har skill ka ek naam, har resume mein ek ginti, aur poori report ke liye ek division.**
