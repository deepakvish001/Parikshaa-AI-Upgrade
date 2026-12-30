## Samasya

**Ek chat ke messages ko number do, har device ko kram se do, aur har message ke liye batao ki wo kahan tak pahuncha.**

```text
Input              Output
15                 a1 1
2                  a1 1
asha a1 a2         a1 2
ravi r1 r2         r1 3
send a1 k1 chalo   r2: 1=chalo 2=jaldi
send a1 k1 chalo   1 sent
send a1 k2 jaldi   r2: 3=ruko
send r1 k1 ruko    1 delivered
sync r2 0          a2: 3=ruko
mark 1             3 sent
sync r2 2          1 read
mark 1
sync a2 2
mark 3
read r2 1
mark 1
```

`r2` ko message 1 aur 2 milte hain, par message 1 sent hi rehta hai. Jab `r2` 2 se sync karta hai tab usne bata diya ki dono save hain, aur message 1 delivered hota hai. `a2` bhejne wale ka hi device hai, isliye uska sync `asha` ke messages ke liye kuch nahi badalta.

## Samasya samjho

- Dobara aaya `send` aam baat hai: pehla jawab kho gaya tha. Use wahi number milna chahiye.
- `sync` ka number sawaal bhi hai aur acknowledgement bhi.
- Ticks doosre vyakti ki baat karte hain, uske kisi bhi ek device par.

> **Note:** Server ko kabhi pata nahi chalta ki jawab kho gaya. Use bas dikhta hai ki device purani jagah se phir maang raha hai.

## Hal tak pahuncho

### Example 1: bus me khoya hua jawab

Message 1 se 4 ruke hain, `batch` 2 hai. `t` 0 se maangta hai aur use 1 aur 2 milte hain, par line toot jaati hai. Wo phir 0 se maangta hai aur 1 aur 2 dobara milte hain. Phir wo 2 se maangta hai, isliye 1 aur 2 delivered hain, aur use 3 aur 4 milte hain.

**Kyun ye example?** Agar server apni ginti se aage badhta, to `t` ko 3 aur 4 milte aur 1 aur 2 wo kabhi na dekhta.

### Brute force

Har message par devices aur padhne walon ke sets rakho. Tab ek `sync` apne neeche ke har message ko chhoota hai, ek call me 3000 tak.

### Optimal

Ek list rakho jisme jagah hi number hai. Har device ke liye rakho kahan tak save aur kahan tak read, aur unhe sirf `max` se badlo. Repeats device aur key ki jodi se pakde jaate hain. Mark message ke number ko doosre vyakti ke devices ke sabse bade number se milata hai. `sync` ka jawab us number se shuru hota hai jo device ne diya.

## Code likho

Ek `Chat` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for send and read, O(batch) for sync, O(devices) for mark, O(messages not read) for unread hai aur extra space O(messages + devices) hai.

Aam galti: Message dete hi doosra tick laga dena. Tests me network kabhi nahi tootta, isliye sab theek lagta hai; bus me bhejne wale ko us message ke do ticks dikhte hain jo kisi ke paas nahi hai.

**Sirf us par bharosa karo jo doosri taraf kehti hai ki save ho gaya.**
