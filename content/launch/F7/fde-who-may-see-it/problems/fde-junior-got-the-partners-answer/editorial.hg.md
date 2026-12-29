## Samasya

**Model ke jawab dobara use karo, par kisi ko aisa text mat do jo uske liye band files se likha gaya.**

```text
Input
1
{"k": 2, "people": {"nikhil": ["@juniors"], "omar": ["@juniors"]}, "parts": [{"id": "F-1/1", "rev": 1, "text": "lease signed by Mr Dey", "readers": ["@juniors"]}, {"id": "F-1/2", "rev": 3, "text": "lease ends in May", "readers": ["@juniors"]}], "finds": {"who signed the lease": ["F-1/1"], "when does it end": ["F-1/2", "F-1/1"]}, "steps": [{"who": "nikhil", "ask": "who signed the lease"}, {"who": "nikhil", "ask": "when does it end"}, {"who": "nikhil", "ask": "who signed the lease"}]}

Output
{"calls": 2, "replies": ["answer 1 from F-1/1.1", "answer 2 from F-1/2.3, F-1/1.1", "answer 1 from F-1/1.1"]}
```

Wahi person wahi sawaal do baar poochhta hai, aur wahi part `F-1/1`, `rev` 1 ke saath, milta hai. Model ko theek wahi milta, isliye uska text dobara use hota hai.

## Samasya samjho

- Dono phone calls ki wajah ek hai: text sirf sawaal ke naam se save hua tha.
- Rights check karna sasta hai, isliye har baar check hote hain.
- Do juniors ek text baantte hain; save karne ka matlab hi yahi hai.

> **Note:** `No file found` save karne laayak nahi. Usme kuch kharch nahi hota, aur wo sirf is person ke liye is pal sach hai.

## Hal tak pahuncho

### Example 1: hospital ka helper, ek ward nurse aur ek surgeon

`k` 2 hai aur teen notes milte hain: A (surgeons), B (sab), C (sab). Nurse ke parts B aur C hain, surgeon ke A aur B: do keys, do calls. Doosri nurse phir B aur C deti hai: koi call nahi.

**Kyun ye example?** `k` par kaatna rights ke baad hota hai, isliye lists sirf band note mein hi alag nahi hoti.

### Brute force

Model ko mili har list likh kar rakho, aur nayi list ko sabse milao. Replies sahi aate hain, par dher har sawaal ke saath badhta hai.

### Optimal

`find` se poocho, jo person padh sakta hai wo rakho, `k` par kaato. Kuch na bache to wahi batao. Warna sawaal aur har part ke `id` aur `rev` se key banao, dict mein dekho, aur model ko tabhi call karo jab wo wahan na ho. Ek nazar poore dher ka kaam karti hai.

## Code likho

Input padho, `answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(parts found) per question hai aur extra space O(answers saved) hai.

Aam galti: Saved jawab par sirf ye check karna ki person uske sources padh sakta hai ya nahi. Leak ruk jaata hai, par partner ko phir bhi wo text milta hai jo unki files ke bina likha gaya.

**Jawab us sab ke naam se save karo jo model ne dekha, aur har sawaal par check karo ki ye person kya dekh sakta hai.**
