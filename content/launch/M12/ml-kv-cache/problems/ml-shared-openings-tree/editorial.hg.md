## Samasya

**Har request ke liye batao ki uske shuru ke kitne blocks pehle se us tree mein hain jismein zyada se zyada `C` blocks aate hain.**

```text
Input           Output
1               0 1 2 1 0
5 2 3           3
5 1 2 3 4 5
4 1 2 7 8
6 1 2 3 4 9 9
4 1 2 7 8
2 9 9
```

Teesri request apne do blocks ka path rakhti hai aur teesre ki jagah banane ke liye `7 8` ko hatati hai. Isiliye request 4 ka sirf ek hit hai.

## Samasya samjho

- Hit count pehle na mile block par ruk jaata hai; baad wale kaam nahi aa sakte.
- Block ka milna uska last use naya kar deta hai, bilkul daalne ki tarah.
- Current request ke blocks uske serve hote waqt kabhi nahi hataye jaate.

> **Note:** Asli server par hit ka matlab hai ki prompt ka utna hissa dobara nahi padhna padta, isliye jawab ka pehla shabd jaldi aata hai.

## Hal tak pahuncho

### Example 1: teen blocks ka tree, ek block ek token

Requests `1 2`, phir `1 3`: tree mein 1, 2, 3 hain. Request `4` ko jagah chahiye. Leaves 2 (last use 1) aur 3 (last use 2) hain, isliye 2 jaata hai. Request `5` 3 ko hatati hai, aur ab 1 ek leaf hai jiska last use 2 hai, jabki 4 ka last use 3 hai.

**Kyun ye example?** Block apne aakhri use ke bahut baad bhi leaf ban sakta hai.

### Brute force

Har opening poori store karo aur sabse purani leaf ke liye sabko dekho. 20,000 stored blocks aur hazaaron removals par ye billions of steps hain.

### Optimal

Har stored block ko number do aur children ko parent ke number aur tokens se dhoondho. Hatane ke liye (last use, block) ka heap rakho. Pair tab judta hai jab request ek leaf par khatam ho, aur jab hatane se parent leaf ban jaaye. Pair nikle to use tabhi lo jab block ab bhi ho, ab bhi leaf ho aur last use wahi ho. Current path ke blocks ka last use current number hai, isliye unka koi purana pair valid nahi hai.

## Code likho

Input padho, `shared_hits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length + blocks * log blocks) hai aur extra space O(total blocks) hai.

Aam galti: Neeche dekhe bina sabse purana block hata dena. Uske children memory mein rehte hain par untak kabhi pahunch nahi sakte.

**Shuruaaton ke tree mein kinaare se kaato aur poore path ka last use naya karo.**
