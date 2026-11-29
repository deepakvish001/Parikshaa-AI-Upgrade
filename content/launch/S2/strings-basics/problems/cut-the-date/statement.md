A railway ticket prints the journey date as `DD-MM-YYYY`, for example `29-11-2026`. The hostel office of Sahyadri college keeps every leave record in a computer that wants dates as `YYYY/MM/DD`, for example `2026/11/29`, so that the records sort by date. The office clerk Sunil bhaiya types many dates every day, and he wants a small program to change the format.

You get `t` dates. **For each date, print the same date as `YYYY/MM/DD`.**

Write the function `reformatDate(s)`. It gets one date `s` in the form `DD-MM-YYYY` and returns it in the form `YYYY/MM/DD`. The program around it reads the dates and prints what your function returns.

Every date has exactly 10 characters: 2 digits for the day, a `-`, 2 digits for the month, a `-`, and 4 digits for the year. Keep the leading zeros: `05-01-2000` becomes `2000/01/05`.
