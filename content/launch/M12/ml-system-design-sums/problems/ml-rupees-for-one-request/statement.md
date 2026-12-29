Work out the machine and cache bill of an app that serves its own language model, and the cost per 1000 requests.

**Write `request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look)`.** `load` is a 1-D float array: `load[h]` is the requests per second in hour $h$, steady through that hour.

A share `hit` of requests is answered from a cache and reaches no machine. Every other request keeps one machine busy for

$$s = \frac{\text{tokens\_in}}{\text{speed\_in}} + \frac{\text{tokens\_out}}{\text{speed\_out}}$$

seconds (speeds are tokens per second). A machine may be busy at most a share `busy` of the time. So hour $h$ needs

$$\text{need}_h = \frac{\text{load}_h \cdot (1 - \text{hit}) \cdot s}{\text{busy}}$$

machines. Machines are rented **whole and by the hour**: the smallest whole number covering the need, never fewer than `least`. A need above a whole number by at most `0.000001` counts as that number.

A machine costs `rent` rupees an hour. The cache lookup costs `look` rupees per 1000 requests, for **every** request, found or not.

**Return four numbers:**

1. the most machines in any hour;
2. the whole bill in rupees;
3. rupees per 1000 requests, counting all requests; 0 if there were none;
4. idle share: the part of rented machine time with no work; 0 if nothing was rented.
