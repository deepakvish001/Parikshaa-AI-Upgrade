## Samasya

**Folder ki har file ko ek jagah do: li gayi, ya ek reason ke saath chhodi gayi.**

```text
Input
1
{"files": [{"name": "tr20-c.pdf", "model": "TR-20", "lang": "en", "rev": 3, "status": "final", "pages": 40, "letters": 52000, "sum": "a1"}, {"name": "tr20-b.pdf", "model": "TR-20", "lang": "en", "rev": 2, "status": "final", "pages": 38, "letters": 50000, "sum": "b7"}, {"name": "tr20-c (1).pdf", "model": "TR-20", "lang": "en", "rev": 3, "status": "final", "pages": 40, "letters": 52000, "sum": "a1"}, {"name": "tr40-german.pdf", "model": "TR-40", "lang": "de", "rev": 1, "status": "final", "pages": 30, "letters": 41000, "sum": "c2"}], "languages": ["en", "hi"]}

Output
{"left": [["tr20-b.pdf", "old", "tr20-c.pdf"], ["tr20-c (1).pdf", "copy", "tr20-c.pdf"], ["tr40-german.pdf", "language", null]], "take": ["tr20-c.pdf"]}
```

`tr20-b.pdf` ka rev 2 hai aur padhne laayak rev 3 maujood hai. `tr20-c (1).pdf` ka text ek li gayi file jaisa hai. German search ki language nahi hai.

## Samasya samjho

- `take` aur `left` mein milakar utni hi entries hain jitni folder mein files. Customer ko dikhane wala pehla check yahi hai.
- `instead` "wo yahan nahi hai" ko "ye padho" bana deta hai.
- Sabse naye rev ki do files jinka text alag hai, dono chahiye.

> **Note:** Ye list customer ke haath mein har baar honi chahiye jab folder padha jaaye, sirf tab nahi jab wo pooche.

## Hal tak pahuncho

### Example 1: ek model jisme rev 1 final, rev 2 scan, rev 3 draft hai

Rev 3 ko `draft` milta hai aur rev 2 ko `scan`. Bachi hui files mein rev 1 akela hai, isliye wahi sabse naya hai aur liya jaata hai. Manifest dikhata hai ki behtar file chahiye, aur mechanic ke paas phir bhi manual hai.

**Kyun ye example?** Saari files ka sabse bada rev lene se is model ke paas kuch nahi bachta.

### Brute force

Har file ke liye poora folder dekho. Ye sahi hai aur padhne mein aasaan. 200 files par keemat kisi ko nahi dikhti, 200000 par sabko dikhti hai.

### Optimal

Pehle teen niyam ek chhote function mein likho. Pehle chakkar mein har group ki sabse nayi file yaad rakho, sirf un files se jo ise paas karti hain. Doosre chakkar mein kram se reasons do, aur copies ke liye li gayi texts ka dict rakho.

## Code likho

Input padho, `take_in` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n files hai aur extra space O(n) hai.

Aam galti: Pehle sabse naya rev nikaalna aur drafts aur scans ko baad mein hatana. Tab purani file nayi ki wajah se bahar hai, aur nayi bhi bahar hai.

**Document ki jagah wahi le sakta hai jo sach mein kaam aa sake.**
