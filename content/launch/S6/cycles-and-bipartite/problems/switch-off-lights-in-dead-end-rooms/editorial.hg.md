## Samasya

**Batao ki peon har mumkin light band kar de to kaunse rooms aur corridors jalte rehte hain.**

```text
Input   Output
9 9 1   5 5
5
1 2
2 3
3 1
3 4
4 5
1 6
6 7
7 8
2 9
```

Chain 8, 7, 6 room 1 se latki hai aur room 9 room 2 se, to chaaron band ho jaate hain. Room 5 ka office chain 3, 4, 5 ko thaame rakhta hai. Paanch rooms aur paanch corridors bachte hain.

## Samasya samjho

- Peon sirf jalte rooms tak jaane wale corridors ginta hai.
- Office kabhi band nahi hota, chahe koi jalta padosi na ho.
- Band karne ka kram aakhri jawab nahi badalta.

> **Note:** Ek light band karne se doosre rooms sirf zyada taiyaar hote hain, kam nahi.

## Hal tak pahuncho

### Example 1: poonch wali ring

Ring 1-2-3 aur poonch 3-4-5 lo, koi office nahi. Room 5 ka ek corridor hai, to band. Ab room 4 ka ek hi jalta padosi hai, wo bhi band. Ring ke har room ke do hain, to 3 rooms aur 3 corridors bachte hain.

**Kyun ye example?** Room 4 shuru me taiyaar nahi tha. Isse dikhta hai ki naye dead ends bante hain.

### Brute force

Jab tak kuch badle, saare rooms par baar-baar ghoomo. Ek lambi line par rooms jitne rounds lagte hain, yaani arabon steps.

### Optimal

Har room ke jalte padosiyon ki ginti rakho. Har non-office room jiske paas zyada se zyada 1 hai, queue me daalo. Ek room nikaalo, band karo, uske bache corridors total se ghatao, aur har jalte padosi ki ginti 1 kam karo. Jo padosi theek 1 par aaye aur office na ho wo queue me jaata hai. Har room queue me ek hi baar jaata hai.

## Code likho

Input padho, `stillLit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:switch-off-lights-in-dead-end-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf shuru wale dead ends band karna, ya baad me offices ko bachana bhool jaana.

**Dead ends ko degrees ki queue se chheelo; bachte hain cycles aur protected rooms tak ke raaste.**
