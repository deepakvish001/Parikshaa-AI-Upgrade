## Samasya

**Ek file ko aise index se nikalo jisme parts kai files mein baante ja sakte hain.**

```text
Input
1
{"files": [{"id": "F-7", "parts": ["notice of rent"]}, {"id": "F-9", "parts": ["rent deed", "notice of stay"]}], "steps": [{"find": "notice"}, {"delete": "F-7"}, {"find": "notice"}, {"delete": "F-7"}]}

Output
{"links": 5, "parts": 2, "steps": [["F-7", "F-9"], 1, ["F-9"], 0], "words": ["deed", "notice", "of", "rent", "stay"]}
```

`F-7` ka ek part hai. Wo jaata hai, aur uski ID `notice`, `of` aur `rent` ki lists se hat-ti hai. Ye lists khaali nahi hoti, kyunki `F-9` bhi ye words use karti hai.

## Samasya samjho

- Part ka `files` batata hai ki use abhi kaun chahta hai.
- Part ke words theek-theek batate hain ki kaunsi lists theek karni hain.
- Wahi delete do baar aa sakta hai.

> **Note:** Saved jawab aur backups mein bhi us kaagaz ki line ho sakti hai. Saaf index sirf pehli jagah hai jahan dekhna hai.

## Hal tak pahuncho

### Example 1: photo studio jisme ek page do orders mein lagta hai

Part `P1` files A aur B mein hai, part `P2` sirf A mein. A delete karne par `P1` B ke saath rehta hai, aur `P2` jaata hai. Jawab 1. Uske baad B delete karne par `P1` jaata hai, aur jawab phir 1.

**Kyun ye example?** Ek hi page do tarah se chalta hai: pehle delete par rehta hai, doosre par jaata hai.

### Brute force

Index ko bhoolo aur bachi hui files se use dobara banao. Ye hamesha sahi hai, aur chhote office ke liye raat ko achha plan bhi hai. Laakhon parts ho to ek delete ke liye bahut slow hai.

### Optimal

Wo parts list karo jinme file ka naam hai. Har ek se naam hatao. Agar koi file na bache, to part ke apne words par chalo, har list se uski ID hatao, jo list khaali hui use hatao, aur part hatao. Sirf wahi chhua jaata hai jo is file ka hai.

## Code likho

Input padho, `remove_file` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(parts + words of the parts that go) per deletion hai aur extra space O(parts of the file) hai.

Aam galti: Sirf `index["parts"]` se delete karna. Phir words ki lists aise part tak le jaati hain jo hai hi nahi, aur agli search toot jaati hai ya saved copy se quote karti hai.

**Jisne index mein entry daali, use nikalna bhi aana chahiye.**
