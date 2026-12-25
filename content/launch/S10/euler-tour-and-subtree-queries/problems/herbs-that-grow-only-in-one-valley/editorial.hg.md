## Samasya

**Badlaavon ke baad wo kismein gino jo v ke subtree ke bahar kahin nahi ugti.**

```text
Input     Output
4 4       2
1 2 2     1
1 2 2 3   2
2 2
1 1 2
2 2
2 1
```

Gaon 2 ke neeche 2, 3 aur 4 hain. Shuru me kism 2 aur 3 ke saare paudhe wahin hain. Gaon 1 kism 2 le to wo kism gaon 2 ke subtree se nikal jaati hai.

## Samasya samjho

- Jis kism ka koi gaon nahi, wo kabhi nahi ginti.
- Poochha gaya gaon khud apne subtree me hai.
- Ek badlaav do kismon ko chhoota hai: purani aur nayi.

> **Note:** Subtree ke andar ki ginti update karna mushkil hai. Aisi ek jagah dhoondo jo poori kism ki jagah le.

## Hal tak pahuncho

### Example 1: ek kism ke teen gaon

Gaon 1 ke bachche 2 aur 3 hain. Kism 7, gaon 2 aur 3 me hai, to uska khaas gaon 1 hai, aur sirf gaon 1 use ginta hai. Gaon 3 kism 8 le to 7 ka khaas gaon neeche 2 par aata hai, aur kism 8 gaon 3 par.

**Kyun ye example?** Ek gaon hatne se nishaan neeche khisakta hai, yahi case bhoolna aasaan hai.

### Brute force

Har sawaal par subtree chalo aur ginti compare karo. Karib 2 billion steps.

### Optimal

Kism ke saare gaon v ke neeche tabhi hain jab unka lowest common ancestor v ke neeche ho. In gaon ko entry time se sort karo. Unka common ancestor pehle aur aakhri wale ka hai, kyunki baaki sab tour me in dono ke beech hain. To har kism ko bas entry times ki sorted list chahiye. Entry times par Fenwick tree me uske common ancestor par ek nishaan rakho. Badlaav ek list se time nikaalta hai, doosri me daalta hai, aur zyada se zyada do nishaan hilata hai. Sawaal v ke block ka sum hai.

## Code likho

Input padho, `localHerbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:herbs-that-grow-only-in-one-va-run]]

Time complexity O((n + q) log n), plus short list moves hai aur extra space O(n) hai.

Aam galti: sirf nayi kism ka nishaan hilana.

**Poore group ko uske common ancestor se badlo, aur subtree sawaal range sum ban jaata hai.**
