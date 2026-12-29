## Samasya

**Pichhle run ke baad ka har change ek baar laao, chahe bahut se changes ka time ek hi ho.**

```text
Input
1
{"mark": {"time": "2026-11-03T18:05:00Z", "nos": ["A-7"]}, "size": 3, "objects": [{"no": "A-2", "updated_at": "2026-11-03T09:00:00Z"}, {"no": "A-7", "updated_at": "2026-11-03T18:05:00Z"}, {"no": "A-9", "updated_at": "2026-11-04T10:30:00Z"}, {"no": "A-4", "updated_at": "2026-11-04T11:00:00Z"}]}

Output
{"changed": ["A-9", "A-4"], "mark": {"nos": ["A-4"], "time": "2026-11-04T11:00:00Z"}}
```

A-2 mark se pehle hai aur A-7 usmein hai. A-9 aur A-4 laaye jaate hain, aur mark A-4 ke time par chala jaata hai.

## Samasya samjho

- "Ho chuka" ek jodi hai, number **aur** time.
- `skip` abhi ke time par dekhe saare objects ginta hai, ho chuke wale bhi.
- Mark ko apne time ke numbers yaad rakhne hain, warna agla run unmein fark nahi kar sakta.

> **Note:** Bahut si teams jaan boojh kar kuch minute peeche se maangti hain aur lene wale ko wo chhodne deti hain jo uske paas hai. Iske liye aisa store chahiye jo ek hi change do baar lene par na bigde.

## Hal tak pahuncho

### Example 1: 2 ke jawab, aur 12:00 par teen objects B, C, D

11:00 se maangne par A (11:30) aur B aate hain. Ab 12:00 se skip 1 ke saath maango: C aur D aate hain. Phir 12:00 se skip 3: kuch nahi, ant.

**Kyun ye example?** Group beech mein kat jaata hai, aur agli call uske andar se shuru hoti hai.

### Brute force

Poori table ho to bas sort aur filter kar lete. Server chhote tukde deta hai aur door tak skip mana karta hai, isliye shuruaat ko aage badhna padta hai.

### Optimal

`since` aur `skip` rakho. Har object ke liye, uska time `since` se alag ho to `since` wahan le jao aur `skip` 0 karo; phir use gino. Ho chuka na ho to use lo. Uska time naye mark ke time se baad ka ho to us se naya mark shuru karo, warna uska number jodo.

## Code likho

Input padho, `pull_changes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per case, c changes hai aur extra space O(c) hai.

Aam galti: Aakhri dekhe time ke ek second baad se maangna. Ye aasaan hai aur chupchaap har us group ka baaki hissa kho deta hai jo page se kata tha.

**Time list mein ek jagah nahi hai; time aur uske andar ki ginti hai.**
