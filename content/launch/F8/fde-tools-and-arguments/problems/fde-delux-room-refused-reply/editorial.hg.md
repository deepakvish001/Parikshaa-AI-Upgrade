## Samasya

**Tool jis bhi tarah khatam ho, use aise reply mein badlo jo model ko agla step bataye.**

```text
Input
1
{"args": {"room_type": "delux", "nights": 2}, "tool": {"bad": ["room_type", ["single", "twin", "deluxe"]]}}

Output
{"log": [], "reply": {"message": "room_type was \"delux\". Use one of: single, twin, deluxe.", "next": "fix", "ok": false}, "runs": 1}
```

`room_type` `"delux"` bheja gaya tha. Reply wahi value dohraata hai aur teen room types ki list deta hai, `next` mein `fix` ke saath.

## Samasya samjho

- Teen tarah ki failure ke teen steps hain: call badlo, call dohrao, call karna band karo.
- Galat value JSON mein dikhate hain kyunki model ne use usi roop mein likha tha.
- "and 2 more" imaandari hai. Iske bina model guest se kahega ki sirf paanch slots hain.

> **Note:** List jaan boojhkar chhoti rakho. 300 room numbers wala reply chat ke har agle step par paise khaata hai.

## Hal tak pahuncho

### Example 1: ek guest jise dinner ke liye table chahiye

Tool `time` ke liye `BadInput` raise karta hai, allowed texts `19:00` aur `20:00` hain, aur `args` mein `time` null hai. Field maujood hai, isliye reply kehta hai "time was null. Use one of: 19:00, 20:00." Ab model guest se poochta hai ki dono mein se kaunsa theek rahega.

**Kyun ye example?** Ye us field mein jo null hai aur us field mein jo kabhi aayi hi nahi, farak dikhata hai.

### Brute force

Tool ka description padho aur usse reply chuno. Kaagaz par chalta hai, par asli tool sirf return ya raise karke batata hai.

### Optimal

Call ko ek `try` mein rakho. `BadInput` pakdo aur do sentences banao, `Busy` pakdo, aur aakhir mein baaki har exception, jiska text log mein jaata hai. General hissa special walon ke baad hona chahiye, warna unke errors bhi wahi le lega.

## Code likho

Input padho, `run_for_model` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size of the case) hai aur extra space O(size of the case) hai.

Aam galti: Aasaan hai isliye `str(error)` model ko bhej dena. Model ko isse kam madad milti hai, aur servers aur tables ke naam guest ke saamne aa jaate hain.

**Model ke liye error batata hai kya galat tha, kya allowed hai aur ab kya karna hai.**
