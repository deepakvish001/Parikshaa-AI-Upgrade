## Samasya

**Settings ki ek diary banao jo bataye ki kisi bhi pal setting kya thi.**

```text
Input       Output
6           -1
S 1 10 40   40
S 1 20 70   40
G 1 15      70
G 1 20      -1
G 1 5       -1
G 2 30
```

Setting 1 ke changes time 10 aur 20 par hain. Time 15 in dono ke beech hai, to jawab 40; time 20 par doosra change gin liya jaata hai.

## Samasya samjho

- `change` ko milne wale time saari settings me sirf badhte hain.
- `valueAt` kisi bhi pal ke baare me pooch sakta hai, aur theek usi pal ka change ginta hai.
- Har operation ek number print karta hai, dene ko kuch na ho to `-1`.

> **Note:** Kuch delete nahi hota, to memory changes ki ginti ke saath badhti hai. Beete time ka jawab dene ki yahi keemat hai.

## Hal tak pahuncho

### Example 1: teen changes aur do sawaal

Ring volume time 2 par 5, time 6 par 1 aur time 9 par 7 hoti hai. Time 8 par, 8 ke baad ka na ho aisa aakhri change 6 par hai, to 1. Time 1 par abhi koi change nahi, to -1.

**Kyun ye example?** Ek sawaal do changes ke beech hai aur ek sabse pehle, aur yahi do case sahi karne hain.

### Brute force

Saare changes ek list me daalo aur har sawaal par poori list padho. 40000 operations par ye karodon steps hain.

### Optimal

Har setting ko apni list do. Naye change end me jaate hain, to list time se sorted rehti hai. Sawaal par binary search se poochhe gaye time se bada pehla time dhoondho aur usse pehle wali entry lo. Wo na ho to -1.

## Code likho

Ek `SettingsLog` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-setting-value-at-time-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: pehla time jo chhota nahi hai use dhoondhkar wahi le lena. Isse future ka change milta hai, ya theek us time wala change chhoot jaata hai.

**History ko time se sorted rakho, to beeta hua kal ek binary search door hai.**
