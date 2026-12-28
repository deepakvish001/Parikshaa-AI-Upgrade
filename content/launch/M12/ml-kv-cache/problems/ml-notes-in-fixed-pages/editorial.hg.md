## Samasya

**Barabar size ke blocks ke pool par events chalao aur used blocks, wasted slots aur refuse hue events batao.**

```text
Input   Output
1       2 2 3 4 4 3
4 4 6   2 2 3 4 4 3
0 1 6   1
1 1 2
2 2 1
2 1 3
0 3 2
3 2 0
```

Fork muft hai. Shared aadhe bhare block mein pehli baar likhne par ek copy lagti hai, aur uske baad dono chats apne apne blocks mein likhti hain.

## Samasya samjho

- Shared block ek hi baar gina jaata hai, used mein bhi aur khaali slots mein bhi.
- Refuse hua event sab kuch waisa hi chhodta hai, chahe uska aadha hissa aa sakta tha.
- Jab baaki saari chats ek block chhod chuki hon, to uska aakhri user bina copy ke usmein likh sakta hai.

> **Note:** Blocks ke bina server ko har chat ke sabse lambe mumkin jawab ki jagah pehle se rakhni padti hai. Blocks ke saath har chat ka waste ek block se kam hai.

## Hal tak pahuncho

### Example 1: chaar ke blocks mein do chats

Chat 1 mein 5 tokens hain: 4 aur 1 ke blocks, waste 3. Chat 2 fork hoti hai: ab bhi 2 blocks. Chat 2 mein 4 tokens judte hain: wo 1 token wale block ki copy banati hai, use 4 tak bharti hai aur 1 token naye block mein rakhti hai. Ab 4 blocks mein 4, 1, 4 aur 1 tokens hain, waste 6.

**Kyun ye example?** Ek hi grow ko ek block copy ke liye aur ek baaki tokens ke liye chahiye.

### Brute force

Har event ke baad har chat ke blocks dekho aur alag alag blocks gino. Lambi chat ke hazaaron forks par ye har event ke liye croreon steps hain.

### Optimal

Har block ka use count, free blocks ki list aur stored tokens ki ginti rakho. Grow pehle nikalta hai ki aakhri block mein kitna `room` hai, copy chahiye ya nahi, aur baaki tokens kitne blocks lenge. Sab kuch aa jaaye tabhi wo kuch badalta hai. Fork ek array step mein chat ke blocks ke counts mein 1 jodta hai; free 1 ghatata hai aur jo blocks 0 par aaye unhe lautata hai. Waste = used blocks guna `B`, minus stored tokens.

## Code likho

Input padho, `run_pool` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e * P) in fast array steps hai aur extra space O(P + total blocks of all chats) hai.

Aam galti: Naye tokens ki jagah dekhna par copy ki nahi. Ek free block ho to dono alag alag aa jaate lagte hain, aur pool wo block de deta hai jo uske paas hai hi nahi.

**Jab tak sirf padhna hai, share karo; pehli baar likhne se theek pehle copy karo.**
