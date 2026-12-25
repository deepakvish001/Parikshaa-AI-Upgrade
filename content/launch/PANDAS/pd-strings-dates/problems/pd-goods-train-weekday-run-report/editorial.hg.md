## Samasya

**Har nikalne wale weekday ke liye kitne runs the aur sabse lamba run kitne minute ka tha?**

```text
Input                               Output
1                                   Mon=2/150 Wed=1/120
3
2024-03-04 10:00 2024-03-04 12:30
2024-03-06 10:00 2024-03-06 12:00
2024-03-11 08:00 2024-03-11 09:00
```

Do runs Monday ko nikle, 150 aur 60 minute ke, to Monday par 2 aur 150. Wednesday ka akela run, 10:00 se 12:00 tak, `Wed=1/120` deta hai.

## Samasya samjho

- Group sirf nikalne ke time se banta hai.
- Ek run ek din se lamba ho sakta hai.
- Bina run wale din print nahi hote, aur order week wala hai.

> **Note:** do dates ka difference time ki lambai hai, simple number nahi.

## Hal tak pahuncho

### Example 1: do din wala run

Train Friday 22:00 ko nikli aur Sunday 01:00 ko pahunchi. Difference 1 din aur 3 ghante hai. Total 97200 seconds, yaani 1620 minute. Ye `Fri` mein jaata hai. Ek din se chhota hissa sirf 3 ghante yaani 180 minute hai, jo run time nahi hai.

**Kyun ye example?** ye do midnight paar karta hai, to weekday wala aur lambai wala dono rule test hote hain.

### Brute force

`datetime` se har time ko ek fixed din se minutes mein badlo, aur saaton weekdays ke liye counter aur maximum rakho. `O(k)` hai, par parsing aur hisaab khud likhna padta hai.

### Optimal

Dono columns `pd.to_datetime` se parse karo. Unka difference timedelta column hai, aur `.dt.total_seconds() // 60` poore minute deta hai. Nikalne wale column ka `.dt.dayofweek` Monday ke liye 0 se Sunday ke liye 6 deta hai. Minutes ko us number se group karo aur `size` aur `max` maango. `groupby` numbers ko sort karta hai, to week pehle se order mein hai, aur ek chhoti list har number ko naam deti hai.

## Code likho

Input padho, `weekday_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) hai aur extra space O(k) hai.

Aam galti: lambai ke liye `.dt.seconds` lena. Usme sirf poore din nikaalne ke baad bache seconds hote hain.

**Weekday number se group karo aur naam sirf print karte waqt do.**
