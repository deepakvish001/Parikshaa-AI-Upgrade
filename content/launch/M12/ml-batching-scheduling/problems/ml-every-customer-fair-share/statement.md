A print shop with one machine serves many customers. One of them brings a hundred thick books at once. If the shop works strictly in order of arrival, everybody else waits all day. A model server that many clients share has the same trouble, so it keeps a **counter** for each client: the service that this client has had so far. All of this is simulated on the CPU.

There are `m` clients, numbered 0 to `m − 1`, all with counter 0 at the start. Request i arrives at time `arrive[i]` from client `client[i]`, with `prompt[i]` tokens to read and `out[i]` tokens to write. Reading a token takes `u` ms, writing one takes `v` ms, so the request needs

$$\text{cost}_i = u \cdot \text{prompt}_i + v \cdot \text{out}_i$$

milliseconds. The server works on **one** request at a time and never breaks off. A client is **waiting** if at least one of its requests has arrived and has not been started; the request being worked on does not count. The rules:

- **A request arrives.** If its client was not waiting just before, and at least one other client is waiting, then the client's counter is **raised** to the smallest counter among the waiting clients, if it was below it. It is never lowered. If nobody else is waiting, it stays. After that the client is waiting.
- **The server is free** and somebody is waiting: it takes the waiting client with the smallest counter (equal counters: the smallest client number) and starts that client's earliest request (smallest i). At that moment the whole cost of the request is added to the client's counter.

Requests are given in order of arrival, and those with equal times arrive one after the other in the order of the input. If a request arrives at the very moment the server becomes free, the arrival counts first, then the server chooses.

**Write `fair_turns(m, client, arrive, prompt, out, u, v)`.** Return two whole-number arrays: the start time of every request, and the final counter of every client. Do not change the inputs.

The program around your function reads the cases and prints the results.
