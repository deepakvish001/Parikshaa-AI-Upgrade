A cab app answers riders' questions with its own language model on rented machines. The manager asks how many rupees 1000 questions cost.

`load[h]` is the number of requests per second in hour $h$, steady through that hour. A share `hit` of the requests is answered from a cache and never reaches a machine. Every other request keeps one machine busy for

$$s = \frac{\text{tokens\_in}}{\text{speed\_in}} + \frac{\text{tokens\_out}}{\text{speed\_out}}$$

seconds; the speeds are tokens per second. To keep the waits short, a machine may be busy for at most a share `busy` of the time. So hour $h$ needs

$$\text{need}_h = \frac{\text{load}_h \cdot (1 - \text{hit}) \cdot s}{\text{busy}}$$

machines. Machines are rented **whole and by the hour**: each hour gets the smallest whole number that covers its need, and never fewer than `least`. A need that is above a whole number by at most `0.000001` counts as that whole number.

A machine costs `rent` rupees an hour. Looking into the cache costs `look` rupees per 1000 requests, for **every** request, found or not.

**Write `request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look)`.** `load` is a 1-D float array. Return four numbers:

1. the largest number of machines in any hour;
2. the whole bill in rupees;
3. the rupees per 1000 requests, counting all requests; 0 if there were none;
4. the idle share: the part of the rented machine time in which the machines had no work; 0 if nothing was rented.
