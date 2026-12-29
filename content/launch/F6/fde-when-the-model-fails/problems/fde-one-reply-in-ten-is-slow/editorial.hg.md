## Samasya

**Kuch bahut slow replies ko doosri copy se chhota karo, bina likhne wali calls ki copy banaye aur bina traffic dugna kiye.**

```text
Input
1
{"after": 1000, "share": 100, "questions": [{"deadline": 9000, "writes": false, "copies": [[700, true], [600, true]]}, {"deadline": 9000, "writes": false, "copies": [[9500, true], [600, false]]}, {"deadline": 500, "writes": false, "copies": [[700, true], [600, true]]}]}

Output
[{"at": 700, "cancelled": [], "starts": [0], "text": "from copy 1"}, {"at": 9000, "cancelled": [1], "starts": [0, 1000], "text": null}, {"at": 500, "cancelled": [1], "starts": [0], "text": null}]
```

Sawaal 2 dono limits dikhata hai: fail hui copy kuch tay nahi karti, aur deadline intezaar khatam karti hai.

## Samasya samjho

- Hedge retry nahi hai. Pehli copy chalti rehti hai aur ab bhi jeet sakti hai.
- `after` ka wait zyadatar replies ke time se lamba ho. Tab kam copies jaati hain, aur wahin jahan madad karti hain.
- Ginti hume kharab shaam par sambhalti hai, jab har reply slow hai aur copies sirf load badhaati.

> **Note:** `after` apne log se nikalo: wo time jisme 10 mein se 9 replies aa gayi. Model badalne par use phir dekho.

## Hal tak pahuncho

### Example 1: ek slow aur ek tooti reply

`after` 800 hai aur copies allowed hain. Copy 1 ko 5000 chahiye. 800 par copy 2 shuru hoti hai aur 1000 par fail. Copy 1 abhi chal rahi hai, isliye hum rukte hain, aur uska jawab 5000 par aata hai. Agar copy 1 300 par fail hoti, to copy 2 300 par shuru hoti, aur uske baad teesri copy nahi aati.

**Kyun ye example?** Ye dikhata hai ki failure ke do matlab hain: doosri copy chal rahi ho tab, aur na chal rahi ho tab.

### Brute force

Dono durations test mein hain, isliye bina wait kiye jeetne wala nikal aata hai. Asli client ko ye pata nahi hoti, par rules jaanchne ke liye ye achha hai.

### Optimal

Shuru mein hi tay karo ki doosri copy ho bhi sakti hai ya nahi. Phir jab tak koi copy chal rahi hai loop chalao. Jab tak copy 2 shuru ho sakti hai, sirf `after` tak wait karo, warna deadline tak. Achhi reply baaki ko cancel karke return karti hai. Kharab reply aur chhote wait ka ant ek hi jagah le jaate hain: time bacha ho to copy 2 shuru karo. Deadline loop se bahar laati hai, aur jo chal raha hai wo cancel hota hai.

## Code likho

Ek `Hedger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per question hai aur extra space O(1) hai.

Aam galti: Har cheez ki doosri copy banana. Claim kholne wali call ko pehle aisi key chahiye jo do baar hone se roke, tab hi koi use dohraaye.

**Kuch extra calls ke paise wahan do jahan sabse zyada intezaar bachta hai, aur unhe gino.**
