## Samasya

**Har reading ke baad pichhle w seconds ki sabse oonchi aur sabse neechi value mein kitna fark hai?**

```text
Input   Output
4 3     0
1 10    3
2 13    4
3 9     4
4 11
```

Second 3 par window mein 10, 13 aur 9 hain, to spread 4 hai. Second 4 par 10 purani ho chuki hai, aur 13 minus 9 ab bhi 4 hai.

## Samasya samjho

- Window seconds mein naapi jaati hai, readings ki ginti mein nahi.
- Time mein chhalaang ek hi step mein bahut readings hata sakti hai.

> **Note:** spread 4000 million ho sakta hai, jo `int` mein nahi aata.

## Hal tak pahuncho

### Example 1: jo reading kabhi maayne nahi rakhegi

`w = 10` aur values 5, phir 8 lo. 8 aane par 5 purani bhi hai aur neechi bhi: jab tak 5 window mein hai, 8 bhi hai. To 5 highest wali deque se nikal jaati hai. Lowest wali deque mein wo rehti hai, jahan wo sabse achhi hai.

**Kyun ye example?** isi liye har deque readings ko hamesha ke liye phenk sakti hai.

### Brute force

Window rakho aur har reading ke baad use dhoondo. 80000 readings ki window arabon steps deti hai.

### Optimal

Readings ki do deques rakho. `high` mein values head se tail tak girti hain; `low` mein badhti hain. Nayi reading ke liye tail se har wo reading poll karo jise wo harati hai, phir use tail par offer karo. Phir head se `while` loop mein wo readings poll karo jinka second zyada se zyada `t - w` hai; nayi kabhi nahi hatti, kyunki `w` kam se kam 1 hai. Ab heads sabse oonchi aur sabse neechi hain. Har reading har deque mein zyada se zyada ek baar judti aur hatti hai, isliye poora run linear hai.

## Code likho

Ek `Monitor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: purani readings ko `if` se hatana. Lambi khamoshi ke baad kai purani hoti hain, aur koi peeche reh jaati hai.

**Jo value purani bhi ho aur kamzor bhi, wo kabhi nahi jeetegi, use tail se hata do.**
