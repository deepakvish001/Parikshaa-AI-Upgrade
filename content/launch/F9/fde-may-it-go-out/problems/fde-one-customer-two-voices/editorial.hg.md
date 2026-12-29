## Samasya

**Har customer ko ek pakki jagah do, taaki sirf share tay kare ki naya version kab se jawab dega.**

```text
Input
1
{"plan": {"release": "sorter-2", "always_new": ["C-2001"], "always_old": []}, "messages": [{"id": "M-809", "customer": "C-1358", "share": 1000}, {"id": "M-812", "customer": "c-1358", "share": 1000}, {"id": "M-813", "customer": "C-2001", "share": 1000}, {"id": "M-814", "customer": "C-9", "share": 1000}, {"id": "M-815", "customer": null, "share": 10000}]}

Output
["new", "new", "new", "old", "old"]
```

C-1358 ka number 542 hai, isliye share 1000 par uske dono messages ko naya version milta hai. C-9 ka number 4445 hai, aur us customer ko share ke usse upar jaane tak rukna hai.

## Samasya samjho

- Number customer ka hai: do messages ke do number nahi hone chahiye.
- Share wo line hai jo khisakti hai, customers apni jagah khade rehte hain.
- `release` text mein isliye hai ki agla trial hamesha unhi logon se shuru na ho.

> **Note:** Python ka apna `hash()` text ke liye program ke har start par badal jaata hai. Jo hissa hafton tak chalna hai, uske liye aisa hash lo jo har jagah ek jaisa ho.

## Hal tak pahuncho

### Example 1: badhta hua share

Maano ek customer ka number 1530 hai. Share 1000 par jawab old hai, 2000 par new, aur 5000 par bhi new. Jiska number 1000 se neeche hai, wo raaste mein version 2 nahi khota.

**Kyun ye example?** Ye dikhata hai ki share badh sakta hai, par text ka hissa nahi hona chahiye.

### Brute force

Sawaal ulta karo: is customer ko kis share se naya version milta hai? Har customer ki ek value saare messages ka jawab de deti hai. Ye lists mein naam dar naam dhoondta hai.

### Optimal

Pehle ID saaf karo. Customer na ho to turant nikal jao, phir `always_old` ke liye, phir `always_new` ke liye. `release:ID` ko hash karo, pehle 8 hex digits modulo 10000 lo, aur number share se chhota ho to new kaho.

## Code likho

Input padho, `which_sorter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · l) per case hai aur extra space O(l) hai.

Aam galti: Sirf wahi theek karna jo Mrs Irani ne dekha. Message ID hatne se do awaazein chali jaati hain, par share text mein rahe to agle step par sab log phir se baant diye jaate hain.

**Hash usse karo jo wo hai, us se nahi jo abhi chal raha hai.**
