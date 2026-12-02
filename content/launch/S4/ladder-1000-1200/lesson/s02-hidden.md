In a chapter set, the title of the chapter already told you the tool. You only had to apply it. In a contest, an online test or an interview, the hardest minute is the first one: you read a story about a shop, a train or a festival, and you must decide what kind of problem it is. That minute is a skill of its own, and it only grows when you practise it.

So the ladder hides the topic. The statement tells a story, gives the limits, and asks a question. The tool is in those 3 things, never in a tag.

Look at how 1 word changes the tool. Here are 4 questions about the same shop log of daily profits, with n up to 2 · 10^5:

| The question | The tool |
|---|---|
| "What is the total from day l to day r?", asked 10^5 times | prefix sums |
| "What is the best total of any stretch of days?" (a loss is negative) | Kadane |
| "What is the best total of any 7 days in a row?" | a fixed sliding window |
| "How many stretches have a total of exactly T?" (a loss is negative) | prefix sums with a hash map |

The story is the same. The tool changes with the words "many times", "any stretch", "7 days in a row" and "exactly". This is why you read the whole statement and the limits before you choose.

Interviews work the same way. An interviewer rarely says "use a hash map". They watch how you get there: you say the brute force, its cost at the limits, and then the clue that points to something faster. Practise saying that chain aloud. It is half of the marks in an interview.
