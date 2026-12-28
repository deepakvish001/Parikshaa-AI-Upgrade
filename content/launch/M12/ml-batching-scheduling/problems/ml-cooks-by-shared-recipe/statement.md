Two dishes that start with the same steps cost a cook less than two that share nothing: the common beginning is cooked once. Prompts behave the same way. If a model server has already read "You are a helpful shop assistant …", the next prompt with this opening needs only its own rest. So requests with equal openings should go to the **same** server. Everything here is simulated on the CPU.

There are `n` requests, each a list of token numbers. First all requests are put in **dictionary order**: compare the first tokens as numbers, on a tie the second ones, and so on; a list that is the beginning of another comes before it. Then the sorted row is cut into `s` consecutive parts: server 0 takes the first part, server 1 the next, up to server `s − 1`. **The servers keep this order**, whatever their speeds. A part may be **empty**. Every request belongs to exactly one part.

A server starts with nothing read. Its **work** is the number of different non-empty beginnings (prefixes) of the requests in its part: a beginning that several of its requests share is read once. For the requests `5 1 2` and `5 1 3` the beginnings are `5`, `5 1`, `5 1 2` and `5 1 3`, so the work is 4. Two servers that both need the beginning `5` both read it. An empty part has work 0.

Server j reads `speeds[j]` tokens a second, so it is done after

$$\text{time}_j = \frac{\text{work}_j}{\text{speeds}_j}$$

**Write `least_time(requests, speeds)`.** `requests` is a list of lists of whole numbers in any order, and may hold equal requests; `speeds` is a list of whole numbers. Choose the cuts so that the **largest** time over all servers is as small as possible, and return that time. Do not change the inputs.

The program around your function reads the cases and prints the results.
