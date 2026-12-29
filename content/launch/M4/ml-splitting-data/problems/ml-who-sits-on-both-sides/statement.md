From one finished run, find how good a model is on students it has **never seen**. A student has many monthly records, so some students sit in both the train and the test pile. The model guesses the **mess plan** (0 to 9).

- A test record is **familiar** if its student has at least one record in the train pile. All other test records are **new**.
- The accuracy of a group of records is

$$\text{accuracy} = \frac{\text{records guessed right}}{\text{records in the group}}$$

**Write `read_run(train_ids, test_ids, truth, guess)`.** The first two are 1-D arrays with the student number of every record; `truth` and `guess` belong to the test records, in the order of `test_ids`. **Return four things:**

1. the number of familiar test **records**;
2. the accuracy on all test records;
3. the accuracy on the new test records, or `-1.0` if there are none;
4. a 1-D array of the students who are in both piles, each once, in rising order.

Do not change the inputs.
