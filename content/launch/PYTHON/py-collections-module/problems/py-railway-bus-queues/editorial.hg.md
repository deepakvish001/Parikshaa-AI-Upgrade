## Samasya

**Har city ki queue kaise chalayein, chadhne walon ko ginein aur aakhri kuch yaad rakhein?**

```text
Input          Output
2 10           meena
J pune asha    ravi
J agra ravi    agra 1
U pune meena   1
B pune 1       1
B agra 5       meena ravi
T
M pune agra
Q agra
W
L
```

Meena urgent hai, isliye Asha se aage khadi hoti hai aur pehle chadhti hai. Ravi Agra ke liye chadhta hai. Dono cities ka ek ek chadha, aur agra dictionary mein pehle hai. Merge Asha ko Agra bhej deta hai.

## Samasya samjho

- `merge` order bachata hai aur laaye hue logon ko peeche rakhta hai.
- Khaali city ke baare mein poochhne se wo waiting mein nahi ginni chahiye.
- `top` chadhe hue passengers ginta hai, intezaar wale nahi.

> **Note:** har zaroorat `collections` ke ek container se milti hai.

## Hal tak pahuncho

### Example 1: ek cancel hui bus

Maano Delhi mein `p q` aur Surat mein `r` hai. Delhi ko Surat mein merge karo: Surat `r p q` aur Delhi khaali. Surat se 2 chadhao: `r p` jaate hain. Surat ka count 2 hai aur `h = 1` ke saath history mein sirf `p` hai. Ab bhi ek city intezaar mein hai.

**Kyun ye example?** ek hi kahani merge ka order, count aur purana naam girane wali history dikhati hai.

### Brute force

Sadi lists aur chadhe sabhi logon ki list se bhi ho jaata hai, par `pop(0)` poori queue khiskata hai aur har `top` par dobara ginna har bus ke saath badhta hai.

### Optimal

`defaultdict(deque)` pehli baar use hone par queue banata hai, aur dono siron par kaam sasta hai. `Counter` chadhne walon ki sankhya jodta hai, isliye `top` sirf 100 cities dekhta hai aur `(-count, city)` ka minimum leta hai. `maxlen=h` wala `deque` history rakhta hai. `merge` mein `extend` aur `clear` hai, aur same city wala case chhod do. `cities` sirf bhari queues ginta hai.

## Code likho

Ek `Depot` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * cities) hai aur extra space O(q) hai.

Aam galti: ties ke liye `most_common` par bharosa, jo pehli baar ginne ke order par chalta hai, naam par nahi.

**Har sawaal ke liye ek container chuno, aur dhyan rakho ki `defaultdict` kya bana deta hai.**
