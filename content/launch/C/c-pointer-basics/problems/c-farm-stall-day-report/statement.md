A farm sells at a roadside stall. Each day it notes one number: the profit in paise, which is negative on a day of loss. The farmer gives you several records, and wants three facts about each one.

**Write the function `void weekReport(int *profit, int n, long long *total, int *best, int *bestDay)`.** `profit` holds the `n` numbers of one record. Store in `*total` their sum, in `*best` the largest number, and in `*bestDay` the day of that largest number, counting days from `1`. If several days share the largest number, give the **latest** of them.

The program around the function is written for you. It uses the same three variables for every record and prints them after each call, so they still hold the old values when your function starts.
