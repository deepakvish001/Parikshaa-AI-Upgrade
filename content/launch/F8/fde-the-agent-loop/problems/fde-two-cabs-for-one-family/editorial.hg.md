## Samasya

**Kitne bhi crashes hon, steps ki list poori karo, har step ki ek hi booking ke saath, aur jahan koi jaan nahi sakta wahan sach mein "unsure".**

```text
Input
1
{"kinds": {"book_cab": "key", "cab_price": "read"}, "steps": [{"tool": "cab_price", "args": {"day": 1}}, {"tool": "book_cab", "args": {"day": 1}}], "crashes": [{"call": 2, "when": "after"}]}

Output
{"booked": [{"args": {"day": 1}, "tool": "book_cab"}], "reads": 1, "returned": [{"result": {"price": 1001}}, {"result": {"code": "C-1"}}], "starts": 2}
```

Price 1001 likha ja chuka tha aur rehta hai. Cab wala step shuru hua tha par result nahi tha, aur uska supplier `key` kind ka hai, isliye usi `ref` se phir maangne par `C-1` milta hai.

## Samasya samjho

- "Shuru hua" call se pehle likhna hai; baad mein der ho sakti hai.
- Andar se booking ke pehle ka crash aur baad ka crash ek jaise dikhte hain.
- `ref` step ka hota hai, uske args ka nahi.

> **Note:** `ref` aisa chuno jo poore operator ke liye alag ho, sirf chat ke liye nahi, jaise aage trip ka number lagakar. Kai suppliers ek din baad key bhool jaate hain.

## Hal tak pahuncho

### Example 1: camp ka step jis par do baar crash aaya

Call 1 booking se pehle khatam hoti hai. Restart par dhoondhne se kuch nahi milta, isliye call 2 book karti hai, aur program phir khatam. Ab dhoondhne par `C-1` milta hai, aur wo likh liya jaata hai.

**Kyun ye example?** Ek hi step `find` kind ke dono raaston par chalta hai.

### Brute force

Bahar se dekho, jahan har crash dikhta hai, aur har step ki calls tab tak gino jab tak koi bina crash ke na nikle. Books sahi aati hain, par asli agent kabhi nahi dekhta ki supplier ne kiya ya nahi.

### Optimal

Journal ko do collections mein padho, begun aur results. Har step ke liye: result hai to rakho. Shuru nahi hua: likho ki shuru ho raha hai, phir call karo. Shuru hua tha: `blind` unsure hai, `find` ko pehle dhoondho, `read` aur `key` ko bas phir call karo. Har result turant likho.

## Code likho

Input padho, `run_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + e) per start, for e entries in the journal hai aur extra space O(s + e) hai.

Aam galti: `ref` ko args se banana. Restart ke baad bhi wo wahi rehta hai aur chaalaak lagta hai, jab tak nau logon ke parivaar ko do cabs na chahiye hon.

**Jo karne wale ho wo likho, aur pehle se jaano ki baad mein kaise pata chalega ki wo hua ya nahi.**
